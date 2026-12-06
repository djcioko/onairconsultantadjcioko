// stream.js
// DJCIOKOSTUDIO LIVE + GUEST CHAT V1

let peerLive = null;
let broadcastStream = null;
let onlineViewerCounter = null;
let peerPartyHost = null;


function createPublicLiveCallRegistry({
    isActive = () => true
} = {}) {
    const calls = new Set();

    function remove(call) {
        calls.delete(call);
    }

    function closeAll() {
        [...calls].forEach(call => {
            calls.delete(call);

            try {
                call.close();
            } catch (_) {}
        });
    }

    return {
        get size() {
            return calls.size;
        },
        canAnswer() {
            try {
                return Boolean(isActive());
            } catch (_) {
                return false;
            }
        },
        track(call) {
            if (!call || !this.canAnswer()) {
                return false;
            }

            calls.add(call);
            call.on?.('close', () => remove(call));
            call.on?.('error', () => remove(call));
            return true;
        },
        sync() {
            if (!this.canAnswer()) {
                closeAll();
            }
        },
        closeAll
    };
}

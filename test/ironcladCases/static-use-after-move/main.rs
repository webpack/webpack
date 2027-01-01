// A move is checked on every path: used where a move reaches, it is E0382,
// whether that path runs or not.

struct Built {
    code: i32,
}

struct Log {
    last: Option<Built>,
}

fn report(result: Built, failed: bool) -> i32 {
    let mut log = Log { last: None };
    if failed {
        log.last = Some(result);
    }
    let _ = &log;
    result.code
}

fn either(result: Built, failed: bool) -> i32 {
    let mut log = Log { last: None };
    if failed {
        log.last = Some(result);
    } else {
        return result.code;
    }
    let _ = &log;
    0
}

fn early(result: Built, failed: bool) -> i32 {
    let mut log = Log { last: None };
    if failed {
        log.last = Some(result);
        let _ = &log;
        return -1;
    }
    result.code
}

fn renewed(failed: bool) -> i32 {
    let mut log = Log { last: None };
    let mut result = Built { code: 1 };
    if failed {
        log.last = Some(result);
        result = Built { code: 2 };
    }
    let _ = &log;
    result.code
}

fn looped(count: i32) -> i32 {
    let mut log = Log { last: None };
    let result = Built { code: 1 };
    let mut total = 0;
    for turn in 0..count {
        total += result.code;
        if turn > 0 {
            log.last = Some(result);
        }
    }
    let _ = &log;
    total
}

fn counted(failed: bool) -> i32 {
    struct Count {
        last: i32,
    }
    let mut log = Count { last: 0 };
    let code = 1;
    if failed {
        log.last = code;
    }
    let _ = &log;
    code
}

fn generic<T: Copy>(value: T, failed: bool) -> T {
    struct Holder<T> {
        last: Option<T>,
    }
    let mut log = Holder { last: None };
    if failed {
        log.last = Some(value);
    }
    let _ = &log;
    value
}

fn counted_down(count: i32) -> i32 {
    let mut log = Log { last: None };
    let mut left = Built { code: count };
    while left.code > 0 {
        log.last = Some(left);
        left = Built { code: left.code - 1 };
    }
    let _ = &log;
    count
}

fn repeated(count: i32) -> i32 {
    let mut log = Log { last: None };
    let kept = Built { code: 1 };
    for _ in 0..count {
        log.last = Some(kept);
    }
    let _ = &log;
    count
}

fn refilled(count: i32) -> i32 {
    let mut log = Log { last: None };
    let mut left = Built { code: count };
    while left.code > 0 {
        log.last = Some(left);
        left = Built { code: 0 };
    }
    let _ = &log;
    count
}

fn main() {
    report(Built { code: 0 }, false);
    either(Built { code: 0 }, false);
    early(Built { code: 0 }, false);
    renewed(false);
    looped(1);
    counted(false);
    generic(1, false);
    counted_down(0);
    repeated(0);
    refilled(0);
}

// The Rust twin of index.js: rustc rejects the same lines with the same codes.
#![allow(unused)]

use std::collections::HashMap;

struct Chunk {
    size: i32,
}

struct ChunkGroup {
    total: i32,
}

impl ChunkGroup {
    fn push_chunk(&mut self, chunk: Chunk) {
        self.total += chunk.size;
    }

    fn reset(&self) {
        self.total = 0;
    }
}

struct Watcher {
    path: i32,
}

impl Watcher {
    fn poll(&self) -> i32 {
        self.path
    }
}

impl Drop for Watcher {
    fn drop(&mut self) {}
}

fn consume(chunk: Chunk) -> i32 {
    chunk.size
}

fn grow(input: &Chunk) -> i32 {
    input.size += 1;
    input.size
}

fn merge(target: &mut [i32], source: &[i32]) {
    target[0] += source[0];
}

fn swap(first: &mut [i32], second: &mut [i32]) {
    let value = first[0];
    first[0] = second[0];
    second[0] = value;
}

fn view_then_take(view: &Chunk, owner: Chunk) -> i32 {
    view.size + owner.size
}

fn give_back(chunk: &Chunk) -> Chunk {
    *chunk
}

fn move_binding_used_after() -> i32 {
    let options = Chunk { size: 1 };
    let normalized = options;
    normalized.size + options.size
}

fn move_call_used_after() -> i32 {
    let mut group = ChunkGroup { total: 0 };
    let chunk = Chunk { size: 2 };
    group.push_chunk(chunk);
    chunk.size
}

fn move_call_in_loop() -> i32 {
    let chunk = Chunk { size: 3 };
    let mut total = 0;
    for _ in 0..3 {
        total += consume(chunk);
    }
    total
}

fn move_on_one_path(flag: i32) -> i32 {
    let chunk = Chunk { size: 4 };
    if flag > 0 {
        consume(chunk);
    }
    chunk.size
}

fn borrow_mutated() -> i32 {
    let input = Chunk { size: 5 };
    grow(&input)
}

fn borrow_mut_aliased() {
    let mut options = vec![0i32; 1];
    merge(&mut options, &options);
}

fn borrow_mut_twice() {
    let mut pair = vec![0i32; 1];
    swap(&mut pair, &mut pair);
}

fn not_declared_mutable() {
    let pair = vec![0i32; 1];
    pair[0] = 1;
    merge(&mut pair, &pair);
}

fn moved_while_borrowed() -> i32 {
    let chunk = Chunk { size: 6 };
    view_then_take(&chunk, chunk)
}

fn mut_through_shared() {
    let mut group = ChunkGroup { total: 0 };
    group.reset();
    let chunk = Chunk { size: 1 };
    group.push_chunk(chunk);
}

fn moves_honoured(size: i32) -> i32 {
    let mut group = ChunkGroup { total: 0 };
    let first = Chunk { size };
    let second = first;
    if size > 2 {
        group.push_chunk(second);
    } else {
        consume(second);
    }
    for i in 0..3 {
        let chunk = Chunk { size: i };
        group.push_chunk(chunk);
    }
    group.total
}

fn pass_on_borrowed(chunk: &Chunk) -> i32 {
    consume(*chunk)
}

fn lend_borrowed_mutably(column: &[i32]) {
    let other = vec![0i32; 1];
    merge(&mut *column, &other);
}

fn write_not_mutable() {
    let chunk = Chunk { size: 1 };
    chunk.size = 2;
}

fn drop_twice() {
    let watcher = Watcher { path: 1 };
    drop(watcher);
    drop(watcher);
}

fn drop_used_after() -> i32 {
    let watcher = Watcher { path: 2 };
    drop(watcher);
    watcher.poll()
}

fn push_not_mutable() {
    let list = vec![1];
    list.push(2);
}

fn list_used_after_move() -> usize {
    let list = vec![1];
    let moved = list;
    moved.len() + list.len()
}

fn insert_not_mutable() {
    let counts: HashMap<i32, i32> = HashMap::new();
    counts.insert(1, 2);
}

static LIMITS: Vec<i32> = Vec::new();

fn static_not_mutable() {
    LIMITS.push(3);
}

fn consume_list(list: Vec<i32>) -> usize {
    list.len()
}

fn static_moved() -> usize {
    consume_list(LIMITS)
}

struct Bundle {
    modules: Vec<i32>,
    size: i32,
}

impl Bundle {
    fn add(&mut self, module: i32) {
        self.modules.push(module);
    }
}

fn push_while_iterating() {
    let mut list = vec![1];
    for item in &list {
        list.push(*item);
    }
}

fn write_while_iterating() {
    let mut list = vec![1];
    for item in &list {
        list[0] = *item;
    }
}

fn field_while_iterating() -> i32 {
    let mut bundle = Bundle { modules: vec![], size: 0 };
    for module in &bundle.modules {
        bundle.size += *module;
    }
    bundle.size
}

fn method_while_iterating() {
    let mut bundle = Bundle { modules: vec![], size: 0 };
    for module in &bundle.modules {
        bundle.add(*module);
    }
}

fn assign_while_iterating() {
    let mut bundle = Bundle { modules: vec![], size: 0 };
    for module in &bundle.modules {
        bundle.modules = vec![*module];
    }
}

fn unassigned_on_one_path(value: i32) -> i32 {
    let sign;
    if value > 0 {
        sign = 1;
    }
    sign
}

fn unassigned_past_switch(value: i32) -> i32 {
    let kind;
    match value {
        1 => kind = 10,
        2 => kind = 20,
        _ => {}
    }
    kind
}

fn unassigned_past_loop(value: i32) -> i32 {
    let mut last;
    for i in 0..value {
        last = i;
    }
    last
}

fn main() {}

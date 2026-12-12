## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] {[22,23] }[23,24] ;[24,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: FunctionDeclaration[0,27]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,27]
      body[0]: ReturnStatement[15,21]
      body[1]: BlockStatement[22,24]
      body[2]: EmptyStatement[24,25]
```

## prints {"mode":"beautify"}: code

```
function f() {
  return;
  {}
}
```

## prints {"mode":"minify"}: code

```
function f(){return;{}}
```

## prints {"mode":"copy"}: code

```
function f() { return
{}; }
```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] !/~[19,20] function[20,28] ([28,29] )[29,30] {[30,31] return[31,37] num[38,39] }[39,40] ([40,41] )[41,42] ?[42,43] name[43,44] :[44,45] name[45,46] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,47]
      body: ReturnStatement[13,46]
        argument: ConditionalExpression[19,46]
          test: UnaryExpression[19,42] prefix operator="!"
            argument: CallExpression[20,42]
              callee: FunctionExpression[20,40]
                body: BlockStatement[30,40]
                  body: ReturnStatement[31,39]
                    argument: Literal[38,39] value=1 raw="1"
          consequent: Identifier[43,44] name="c"
          alternate: Identifier[45,46] name="d"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return !function () {
    return 1;
  }() ? c : d;
}
```

## prints {"mode":"minify"}: code

```
function f(){return!function(){return 1}()?c:d}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return d}
```

## prints {"mode":"copy"}: code

```
function f(){return!function(){return 1}()?c:d}
```

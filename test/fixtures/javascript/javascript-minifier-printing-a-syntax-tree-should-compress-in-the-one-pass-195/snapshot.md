## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] ([19,20] num[20,21] )[21,22] ?[22,23] name[23,24] ([24,25] )[25,26] :[26,27] name[27,28] ([28,29] )[29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,31]
      body: ReturnStatement[13,30]
        argument: ConditionalExpression[19,30]
          test: Literal[20,21] value=0 raw="0"
          consequent: CallExpression[23,26]
            callee: Identifier[23,24] name="a"
          alternate: CallExpression[27,30]
            callee: Identifier[27,28] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return 0 ? a() : b();
}
```

## prints {"mode":"minify"}: code

```
function f(){return 0?a():b()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return b()}
```

## prints {"mode":"copy"}: code

```
function f(){return(0)?a():b()}
```

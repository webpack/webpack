## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] ([22,23] name[23,24] ?[24,25] name[25,26] :[26,27] name[27,28] )[28,29] &&[29,31] name[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,33]
      body: ReturnStatement[16,32]
        argument: LogicalExpression[22,32] operator="&&"
          left: ConditionalExpression[23,28]
            test: Identifier[23,24] name="a"
            consequent: Identifier[25,26] name="a"
            alternate: Identifier[27,28] name="a"
          right: Identifier[31,32] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(a, c) {
  return (a ? a : a) && c;
}
```

## prints {"mode":"minify"}: code

```
function f(a,c){return(a?a:a)&&c}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,c){return a&&c}
```

## prints {"mode":"copy"}: code

```
function f(a,c){return(a?a:a)&&c}
```

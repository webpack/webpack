## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] for[13,16] ([16,17] name[17,18] in[19,21] name[22,23] )[23,24] {[24,25] {[25,26] var[26,29] name[30,31] =[31,32] num[32,33] ;[33,34] while[34,39] ([39,40] ++/--[40,42] name[42,43] </>/<=/>=[43,44] num[44,45] )[45,46] name[46,47] ([47,48] )[48,49] }[49,50] }[50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,52]
      body: ForInStatement[13,51]
        left: Identifier[17,18] name="k"
        right: Identifier[22,23] name="o"
        body: BlockStatement[24,51]
          body: BlockStatement[25,50]
            body[0]: VariableDeclaration[26,34] kind="var"
              declarations: VariableDeclarator[30,33]
                id: Identifier[30,31] name="b"
                init: Literal[32,33] value=5 raw="5"
            body[1]: WhileStatement[34,49]
              test: BinaryExpression[40,45] operator=">"
                left: UpdateExpression[40,43] prefix operator="--"
                  argument: Identifier[42,43] name="b"
                right: Literal[44,45] value=0 raw="0"
              body: ExpressionStatement[46,49]
                expression: CallExpression[46,49]
                  callee: Identifier[46,47] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (k in o) {
    {
      var b = 5;
      while (--b > 0) g();
    }
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){for(k in o){{var b=5;while(--b>0)g()}}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(k in o)for(var f=5;--f>0;)g()}
```

## prints {"mode":"copy"}: code

```
function f(){for(k in o){{var b=5;while(--b>0)g()}}}
```

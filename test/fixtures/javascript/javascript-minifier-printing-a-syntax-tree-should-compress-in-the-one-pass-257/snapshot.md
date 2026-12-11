## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] ;[27,28] if[28,30] ([30,31] name[31,32] )[32,33] return[33,39] num[40,41] ;[41,42] else[42,46] name[47,48] ([48,49] )[49,50] }[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: FunctionDeclaration[0,51]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,51]
      body[0]: IfStatement[16,28]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[21,28]
      body[1]: IfStatement[28,50]
        test: Identifier[31,32] name="b"
        consequent: ReturnStatement[33,42]
          argument: Literal[40,41] value=1 raw="1"
        alternate: ExpressionStatement[47,50]
          expression: CallExpression[47,50]
            callee: Identifier[47,48] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return;
  if (b) return 1; else g();
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a)return;if(b)return 1;else g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e,f){if(!e){if(f)return 1;g()}}
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a)return;if(b)return 1;else g()}
```

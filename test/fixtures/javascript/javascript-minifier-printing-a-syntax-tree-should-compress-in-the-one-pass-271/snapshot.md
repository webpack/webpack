## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] ;[25,26] while[26,31] ([31,32] name[32,33] )[33,34] name[34,35] ([35,36] )[36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,38]
      body[0]: IfStatement[14,26]
        test: Identifier[17,18] name="a"
        consequent: ReturnStatement[19,26]
      body[1]: WhileStatement[26,37]
        test: Identifier[32,33] name="a"
        body: ExpressionStatement[34,37]
          expression: CallExpression[34,37]
            callee: Identifier[34,35] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) return;
  while (a) g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)return;while(a)g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){if(!a)for(;a;)g()}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a)return;while(a)g()}
```

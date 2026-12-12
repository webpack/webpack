## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] ;[25,26] name[26,27] ([27,28] )[28,29] ;[29,30] return[30,36] num[37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,39]
      body[0]: IfStatement[14,26]
        test: Identifier[17,18] name="c"
        consequent: ReturnStatement[19,26]
      body[1]: ExpressionStatement[26,30]
        expression: CallExpression[26,29]
          callee: Identifier[26,27] name="a"
      body[2]: ReturnStatement[30,38]
        argument: Literal[37,38] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(c) {
  if (c) return;
  a();
  return 1;
}
```

## prints {"mode":"minify"}: code

```
function f(c){if(c)return;a();return 1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){if(!n)return a(),1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"source":"a.js"}: code

```
function f(n){if(!n)return a(),1}
```

## prints {"mode":"copy"}: code

```
function f(c){if(c)return;a();return 1}
```

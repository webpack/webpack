## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] !/~[17,18] name[18,19] )[19,20] return[20,26] num[27,28] ;[28,29] return[29,35] name[36,37] ([37,38] name[38,39] )[39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="n"
    body: BlockStatement[13,41]
      body[0]: IfStatement[14,29]
        test: UnaryExpression[17,19] prefix operator="!"
          argument: Identifier[18,19] name="n"
        consequent: ReturnStatement[20,29]
          argument: Literal[27,28] value=2 raw="2"
      body[1]: ReturnStatement[29,40]
        argument: CallExpression[36,40]
          callee: Identifier[36,37] name="g"
          arguments: Identifier[38,39] name="n"
```

## prints {"mode":"beautify"}: code

```
function f(n) {
  if (!n) return 2;
  return g(n);
}
```

## prints {"mode":"minify"}: code

```
function f(n){if(!n)return 2;return g(n)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return n?g(n):2}
```

## prints {"mode":"copy"}: code

```
function f(n){if(!n)return 2;return g(n)}
```

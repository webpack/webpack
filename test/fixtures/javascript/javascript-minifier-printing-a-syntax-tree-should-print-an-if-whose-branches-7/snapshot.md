## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] ([18,19] )[19,20] )[20,21] return[21,27] num[28,29] ;[29,30] else[30,34] return[35,41] num[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="y"
    body: BlockStatement[13,44]
      body: IfStatement[14,43]
        test: CallExpression[17,20]
          callee: Identifier[17,18] name="g"
        consequent: ReturnStatement[21,30]
          argument: Literal[28,29] value=1 raw="1"
        alternate: ReturnStatement[35,43]
          argument: Literal[42,43] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(y) {
  if (g()) return 1; else return 1;
}
```

## prints {"mode":"minify"}: code

```
function f(y){if(g())return 1;else return 1}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(y){return g(),1}
```

## prints {"mode":"copy"}: code

```
function f(y){if(g())return 1;else return 1}
```

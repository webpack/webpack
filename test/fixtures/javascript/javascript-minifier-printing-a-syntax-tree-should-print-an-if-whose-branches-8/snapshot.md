## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] num[26,27] ;[27,28] else[28,32] return[33,39] num[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="y"
    body: BlockStatement[13,42]
      body: IfStatement[14,41]
        test: Identifier[17,18] name="y"
        consequent: ReturnStatement[19,28]
          argument: Literal[26,27] value=1 raw="1"
        alternate: ReturnStatement[33,41]
          argument: Literal[40,41] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(y) {
  if (y) return 1; else return 2;
}
```

## prints {"mode":"minify"}: code

```
function f(y){if(y)return 1;else return 2}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(y){return y?1:2}
```

## prints {"mode":"copy"}: code

```
function f(y){if(y)return 1;else return 2}
```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] comment[18,26|20,24|18,20]/* )[26,27] return[27,33] name[34,35] ([35,36] )[36,37] ;[37,38] else[38,42] return[43,49] name[50,51] ([51,52] )[52,53] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="t"
    body: BlockStatement[13,54]
      body: IfStatement[14,53]
        test: Identifier[17,18] name="t"
        consequent: ReturnStatement[27,38]
          argument: CallExpression[34,37]
            callee: Identifier[34,35] name="g"
        alternate: ReturnStatement[43,53]
          argument: CallExpression[50,53]
            callee: Identifier[50,51] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(t) {
  if (t) return g(); else return g();
}
```

## prints {"mode":"minify"}: code

```
function f(t){if(t)return g();else return g()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(t){return t/*! c */?g():g()}
```

## prints {"mode":"copy"}: code

```
function f(t){if(t/*! c */)return g();else return g()}
```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] ([15,16] name[16,17] )[17,18] ;[18,19] if[19,21] ([21,22] num[22,23] )[23,24] name[24,35] ([35,36] name[36,37] )[37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,39]
      body[0]: ExpressionStatement[14,19]
        expression: CallExpression[14,18]
          callee: Identifier[14,15] name="g"
          arguments: Identifier[16,17] name="o"
      body[1]: IfStatement[19,38]
        test: Literal[22,23] value=1 raw="1"
        consequent: ExpressionStatement[24,38]
          expression: CallExpression[24,38]
            callee: Identifier[24,35] name="returnValue"
            arguments: Identifier[36,37] name="o"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  g(o);
  if (1) returnValue(o);
}
```

## prints {"mode":"minify"}: code

```
function f(o){g(o);if(1)returnValue(o)}
```

## prints {"mode":"copy"}: code

```
function f(o){g(o);if(1)returnValue(o)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o){g(o),returnValue(o)}
```

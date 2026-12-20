## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] =[14,15] function[16,24] *[24,25] ([26,27] )[27,28] {[29,30] name[31,36] +/-[37,38] num[39,41] }[42,43] ;[43,44] }[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ClassDeclaration[0,46]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,46]
      body: PropertyDefinition[12,44]
        key: Identifier[12,13] name="p"
        value: FunctionExpression[16,43] generator
          body: BlockStatement[29,43]
            body: ExpressionStatement[31,41]
              expression: YieldExpression[31,41]
                argument: UnaryExpression[37,41] prefix operator="+"
                  argument: Literal[39,41] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
class C {
  p=function* () {
    yield +42;
  };
}
```

## prints {"mode":"minify"}: code

```
class C{p=function*(){yield+42}}
```

## prints {"mode":"copy"}: code

```
class C {
  p = function* () { yield + 42 };
}

```

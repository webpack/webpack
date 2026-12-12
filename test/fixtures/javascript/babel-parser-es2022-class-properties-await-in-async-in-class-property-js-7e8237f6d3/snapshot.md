## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] =[14,15] name[16,21] ([22,23] )[23,24] =>[25,27] name[28,33] +/-[34,35] num[36,38] ;[38,39] }[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ClassDeclaration[0,41]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,41]
      body: PropertyDefinition[12,39]
        key: Identifier[12,13] name="p"
        value: ArrowFunctionExpression[16,38] expression async
          body: AwaitExpression[28,38]
            argument: UnaryExpression[34,38] prefix operator="+"
              argument: Literal[36,38] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
class C {
  p=async () => await +42;
}
```

## prints {"mode":"minify"}: code

```
class C{p=async()=>await+42}
```

## prints {"mode":"copy"}: code

```
class C {
  p = async () => await + 42;
}

```

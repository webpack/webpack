## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[14,15] ([15,16] )[16,17] {[22,23] }[28,29] }[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ClassDeclaration[0,31]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,31]
      body: MethodDefinition[14,29] kind="method"
        key: Identifier[14,15] name="m"
        value: FunctionExpression[15,29]
          body: BlockStatement[22,29]
```

## prints {"mode":"beautify"}: code

```
class C {
  m() {}
}
```

## prints {"mode":"minify"}: code

```
class C{m(){}}
```

## prints {"mode":"copy"}: code

```
class C
{
    m()
    {
    }
}

```

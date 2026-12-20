## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="p" =[15,16] name[17,22] ([23,24] )[24,25] =>[26,28] name[29,34] num[35,37] ;[37,38] }[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ClassDeclaration[0,40]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,40]
      body: PropertyDefinition[12,38]
        key: PrivateIdentifier[12,14] name="p"
        value: ArrowFunctionExpression[17,37] expression async
          body: AwaitExpression[29,37]
            argument: Literal[35,37] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
class C {
  #p=async () => await 42;
}
```

## prints {"mode":"minify"}: code

```
class C{#p=async()=>await 42}
```

## prints {"mode":"copy"}: code

```
class C {
  #p = async () => await 42;
}

```

## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] [[12,13] name[13,18] num[19,20] ][20,21] =[22,23] ([24,25] )[25,26] =>[27,29] {[30,31] }[31,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ClassDeclaration[0,34]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,34]
      body: PropertyDefinition[12,32] computed
        key: AwaitExpression[13,20]
          argument: Literal[19,20] value=0 raw="0"
        value: ArrowFunctionExpression[24,32]
          body: BlockStatement[30,32]
```

## prints {"mode":"beautify"}: code

```
class C {
  [await 0]=() => {};
}
```

## prints {"mode":"minify"}: code

```
class C{[await 0]=()=>{}}
```

## prints {"mode":"copy"}: code

```
class C {
  [await 0] = () => {}
}

```

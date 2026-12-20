## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] string[9,22|10,21]="constructor" ([22,23] )[23,24] {[25,26] }[26,27] }[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ClassDeclaration[0,28]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,28]
      body: MethodDefinition[9,27] kind="constructor"
        key: Literal[9,22] value="constructor" raw="'constructor'"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
```

## prints {"mode":"beautify"}: code

```
class A {
  constructor() {}
}
```

## prints {"mode":"minify"}: code

```
class A{constructor(){}}
```

## prints {"mode":"copy"}: code

```
class A {'constructor'() {}}
```

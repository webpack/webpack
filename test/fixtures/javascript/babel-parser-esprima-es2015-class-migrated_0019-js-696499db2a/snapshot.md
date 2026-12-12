## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] string[9,22|10,21]="constructor" ([22,23] )[23,24] {[24,25] }[25,26] [[27,28] string[28,41|29,40]="constructor" ][41,42] ([42,43] )[43,44] {[44,45] }[45,46] }[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ClassDeclaration[0,47]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,47]
      body[0]: MethodDefinition[9,26] kind="constructor"
        key: Literal[9,22] value="constructor" raw="\"constructor\""
        value: FunctionExpression[22,26]
          body: BlockStatement[24,26]
      body[1]: MethodDefinition[27,46] computed kind="method"
        key: Literal[28,41] value="constructor" raw="\"constructor\""
        value: FunctionExpression[42,46]
          body: BlockStatement[44,46]
```

## prints {"mode":"beautify"}: code

```
class A {
  constructor() {}
  ["constructor"]() {}
}
```

## prints {"mode":"minify"}: code

```
class A{constructor(){}["constructor"](){}}
```

## prints {"mode":"copy"}: code

```
class A {"constructor"(){} ["constructor"](){}}

```

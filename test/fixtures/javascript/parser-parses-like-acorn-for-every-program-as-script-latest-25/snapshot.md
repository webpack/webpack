## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] string[10,23|11,22]="constructor" ([23,24] )[24,25] {[26,27] }[27,28] name[29,35] name[36,47] ([47,48] )[48,49] {[50,51] }[51,52] name[53,58] *[59,60] [[60,61] name[61,67] .[67,68] name[68,76] ][76,77] ([77,78] )[78,79] {[80,81] }[81,82] }[83,84] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body: ClassDeclaration[0,84]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,84]
      body[0]: MethodDefinition[10,28] kind="constructor"
        key: Literal[10,23] value="constructor" raw="'constructor'"
        value: FunctionExpression[23,28]
          body: BlockStatement[26,28]
      body[1]: MethodDefinition[29,52] static kind="method"
        key: Identifier[36,47] name="constructor"
        value: FunctionExpression[47,52]
          body: BlockStatement[50,52]
      body[2]: MethodDefinition[53,82] computed kind="method"
        key: MemberExpression[61,76]
          object: Identifier[61,67] name="Symbol"
          property: Identifier[68,76] name="iterator"
        value: FunctionExpression[77,82] generator async
          body: BlockStatement[80,82]
```

## prints {"mode":"beautify"}: code

```
class A {
  constructor() {}
  static constructor() {}
  async* [Symbol.iterator]() {}
}
```

## prints {"mode":"minify"}: code

```
class A{constructor(){}static constructor(){}async*[Symbol.iterator](){}}
```

## prints {"mode":"copy"}: code

```
class A { 'constructor'() {} static constructor() {} async *[Symbol.iterator]() {} }
```

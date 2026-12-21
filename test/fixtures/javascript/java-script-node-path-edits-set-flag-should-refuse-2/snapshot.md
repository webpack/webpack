## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] privateId[8,10|9,10]="a" ;[10,11] name[11,12] ([12,13] )[13,14] {[14,15] this[15,19] .[19,20] privateId[20,22|21,22]="a" }[22,23] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ClassDeclaration[0,24]
    id: Identifier[6,7] name="A"
    body: ClassBody[7,24]
      body[0]: PropertyDefinition[8,11]
        key: PrivateIdentifier[8,10] name="a"
      body[1]: MethodDefinition[11,23] kind="method"
        key: Identifier[11,12] name="m"
        value: FunctionExpression[12,23]
          body: BlockStatement[14,23]
            body: ExpressionStatement[15,22]
              expression: MemberExpression[15,22]
                object: ThisExpression[15,19]
                property: PrivateIdentifier[20,22] name="a"
```

## prints {"mode":"beautify"}: code

```
class A {
  #a;
  m() {
    this.#a;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{#a;m(){this.#a}}
```

## prints {"mode":"copy"}: code

```
class A{#a;m(){this.#a}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MemberExpression"],"exit":false,"at":[{"type":"MemberExpression","do":"setFlag","args":[{"Flag":"computed"},true]}]}}: code

```
class A{#a;m(){this.#a}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MemberExpression"],"exit":false,"at":[{"type":"MemberExpression","do":"setFlag","args":[{"Flag":"computed"},true]}]}}: visits

```
MemberExpression[15,22] !setFlag: javascript syntax: a MemberExpression's computed cannot be set: a private name is never computed
```

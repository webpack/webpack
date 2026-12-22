## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] ;[3,4] ([4,5] {[5,6] name[6,7] :[7,8] num[8,9] }[9,10] )[10,11] ;[11,12] class[12,17] name[18,19] {[19,20] privateId[20,22|21,22]="d" ;[22,23] name[23,24] ([24,25] )[25,26] {[26,27] this[27,31] .[31,32] privateId[32,34|33,34]="d" }[34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: MemberExpression[0,3]
      object: Identifier[0,1] name="a"
      property: Identifier[2,3] name="b"
  body[1]: ExpressionStatement[4,12]
    expression: ObjectExpression[5,10]
      properties: Property[6,9] kind="init"
        key: Identifier[6,7] name="c"
        value: Literal[8,9] value=1 raw="1"
  body[2]: ClassDeclaration[12,36]
    id: Identifier[18,19] name="A"
    body: ClassBody[19,36]
      body[0]: PropertyDefinition[20,23]
        key: PrivateIdentifier[20,22] name="d"
      body[1]: MethodDefinition[23,35] kind="method"
        key: Identifier[23,24] name="m"
        value: FunctionExpression[24,35]
          body: BlockStatement[26,35]
            body: ExpressionStatement[27,34]
              expression: MemberExpression[27,34]
                object: ThisExpression[27,31]
                property: PrivateIdentifier[32,34] name="d"
```

## prints {"mode":"beautify"}: code

```
a.b;
({ c: 1 });
class A {
  #d;
  m() {
    this.#d;
  }
}
```

## prints {"mode":"minify"}: code

```
a.b;({c:1});class A{#d;m(){this.#d}}
```

## prints {"mode":"copy"}: code

```
a.b;({c:1});class A{#d;m(){this.#d}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier","PrivateIdentifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"setName","args":["$x"]},{"type":"Identifier","name":"b","do":"setName","args":["class"]},{"type":"Identifier","name":"c","do":"setName","args":["if"]},{"type":"PrivateIdentifier","do":"setName","args":["e"]}]}}: code

```
$x.class;({if:1});class A{#e;m(){this.#e}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier","PrivateIdentifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"setName","args":["$x"]},{"type":"Identifier","name":"b","do":"setName","args":["class"]},{"type":"Identifier","name":"c","do":"setName","args":["if"]},{"type":"PrivateIdentifier","do":"setName","args":["e"]}]}}: visits

```
Identifier[0,1] !setName
Identifier[2,3] !setName
Identifier[6,7] !setName
Identifier[18,19]
PrivateIdentifier[20,22] !setName
Identifier[23,24]
PrivateIdentifier[32,34] !setName
```

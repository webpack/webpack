## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,16|13,16]="foo" =[17,18] string[19,24|20,23]="bar" ;[24,25] name[28,34] privateId[35,39|36,39]="bar" =[40,41] name[42,45] ;[45,46] }[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ClassDeclaration[0,48]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,48]
      body[0]: PropertyDefinition[12,25]
        key: PrivateIdentifier[12,16] name="foo"
        value: Literal[19,24] value="bar" raw="\"bar\""
      body[1]: PropertyDefinition[28,46] static
        key: PrivateIdentifier[35,39] name="bar"
        value: Identifier[42,45] name="foo"
```

## prints {"mode":"beautify"}: code

```
class A {
  #foo="bar";
  static #bar=foo;
}
```

## prints {"mode":"minify"}: code

```
class A{#foo="bar";static#bar=foo}
```

## prints {"mode":"copy"}: code

```
class A {
  #foo = "bar";
  static #bar = foo;
}

```

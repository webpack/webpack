## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="p" ;[12,13] name[14,15] ([15,16] )[16,17] {[18,19] return[20,26] this[27,31] .[31,32] privateId[32,34|33,34]="p" ;[34,35] }[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ClassDeclaration[0,39]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,39]
      body[0]: PropertyDefinition[10,13]
        key: PrivateIdentifier[10,12] name="p"
      body[1]: MethodDefinition[14,37] kind="method"
        key: Identifier[14,15] name="m"
        value: FunctionExpression[15,37]
          body: BlockStatement[18,37]
            body: ReturnStatement[20,35]
              argument: MemberExpression[27,34]
                object: ThisExpression[27,31]
                property: PrivateIdentifier[32,34] name="p"
```

## prints {"mode":"beautify"}: code

```
class A {
  #p;
  m() {
    return this.#p;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{#p;m(){return this.#p}}
```

## prints {"mode":"copy"}: code

```
class A { #p; m() { return this.#p; } }
```

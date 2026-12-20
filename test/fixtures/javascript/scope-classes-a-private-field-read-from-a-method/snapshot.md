## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="p" =[13,14] num[15,16] ;[16,17] name[18,19] ([19,20] )[20,21] {[22,23] return[24,30] this[31,35] .[35,36] privateId[36,38|37,38]="p" }[39,40] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ClassDeclaration[0,42]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,42]
      body[0]: PropertyDefinition[10,17]
        key: PrivateIdentifier[10,12] name="p"
        value: Literal[15,16] value=1 raw="1"
      body[1]: MethodDefinition[18,40] kind="method"
        key: Identifier[18,19] name="m"
        value: FunctionExpression[19,40]
          body: BlockStatement[22,40]
            body: ReturnStatement[24,38]
              argument: MemberExpression[31,38]
                object: ThisExpression[31,35]
                property: PrivateIdentifier[36,38] name="p"
```

## prints {"mode":"beautify"}: code

```
class C {
  #p=1;
  m() {
    return this.#p;
  }
}
```

## prints {"mode":"minify"}: code

```
class C{#p=1;m(){return this.#p}}
```

## prints {"mode":"copy"}: code

```
class C { #p = 1; m() { return this.#p } }
```

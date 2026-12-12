## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="x" =[13,14] num[15,16] ;[16,17] name[18,19] ([19,20] )[20,21] {[22,23] return[24,30] this[31,35] .[35,36] privateId[36,38|37,38]="x" ;[38,39] }[40,41] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ClassDeclaration[0,43]
    id: Identifier[6,7] name="P"
    body: ClassBody[8,43]
      body[0]: PropertyDefinition[10,17]
        key: PrivateIdentifier[10,12] name="x"
        value: Literal[15,16] value=1 raw="1"
      body[1]: MethodDefinition[18,41] kind="method"
        key: Identifier[18,19] name="m"
        value: FunctionExpression[19,41]
          body: BlockStatement[22,41]
            body: ReturnStatement[24,39]
              argument: MemberExpression[31,38]
                object: ThisExpression[31,35]
                property: PrivateIdentifier[36,38] name="x"
```

## prints {"mode":"beautify"}: code

```
class P {
  #x=1;
  m() {
    return this.#x;
  }
}
```

## prints {"mode":"minify"}: code

```
class P{#x=1;m(){return this.#x}}
```

## prints {"mode":"copy"}: code

```
class P { #x = 1; m() { return this.#x; } }
```

## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,16] ([16,17] )[17,18] {[19,20] class[25,30] name[31,32] {[33,34] privateId[41,43|42,43]="x" =[44,45] this[46,50] .[50,51] privateId[51,53|52,53]="y" ;[53,54] }[59,60] }[63,64] privateId[68,70|69,70]="y" ;[70,71] }[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body: ClassDeclaration[0,73]
    id: Identifier[6,7] name="B"
    body: ClassBody[8,73]
      body[0]: MethodDefinition[12,64] kind="method"
        key: Identifier[12,16] name="meth"
        value: FunctionExpression[16,64]
          body: BlockStatement[19,64]
            body: ClassDeclaration[25,60]
              id: Identifier[31,32] name="A"
              body: ClassBody[33,60]
                body: PropertyDefinition[41,54]
                  key: PrivateIdentifier[41,43] name="x"
                  value: MemberExpression[46,53]
                    object: ThisExpression[46,50]
                    property: PrivateIdentifier[51,53] name="y"
      body[1]: PropertyDefinition[68,71]
        key: PrivateIdentifier[68,70] name="y"
```

## prints {"mode":"beautify"}: code

```
class B {
  meth() {
    class A {
      #x=this.#y;
    }
  }
  #y;
}
```

## prints {"mode":"minify"}: code

```
class B{meth(){class A{#x=this.#y}}#y}
```

## prints {"mode":"copy"}: code

```
class B {
  meth() {
    class A {
      #x = this.#y;
    }
  }

  #y;
}
```

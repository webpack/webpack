## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="x" ;[12,13] name[14,15] ([15,16] name[16,17] )[17,18] {[18,19] return[20,26] privateId[27,29|28,29]="x" in[30,32] name[33,34] ;[34,35] }[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ClassDeclaration[0,39]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,39]
      body[0]: PropertyDefinition[10,13]
        key: PrivateIdentifier[10,12] name="x"
      body[1]: MethodDefinition[14,37] kind="method"
        key: Identifier[14,15] name="m"
        value: FunctionExpression[15,37]
          params: Identifier[16,17] name="o"
          body: BlockStatement[18,37]
            body: ReturnStatement[20,35]
              argument: BinaryExpression[27,34] operator="in"
                left: PrivateIdentifier[27,29] name="x"
                right: Identifier[33,34] name="o"
```

## prints {"mode":"beautify"}: code

```
class C {
  #x;
  m(o) {
    return #x in o;
  }
}
```

## prints {"mode":"minify"}: code

```
class C{#x;m(o){return#x in o}}
```

## prints {"mode":"copy"}: code

```
class C { #x; m(o){ return #x in o; } }
```

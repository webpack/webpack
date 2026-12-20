## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="x" ;[12,13] privateId[14,16|15,16]="y" ;[16,17] }[18,19] class[21,26] name[27,28] {[29,30] privateId[31,33|32,33]="x" =[34,35] num[36,37] ;[37,38] privateId[39,41|40,41]="y" =[42,43] num[44,45] ;[45,46] }[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: ClassDeclaration[0,19]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,19]
      body[0]: PropertyDefinition[10,13]
        key: PrivateIdentifier[10,12] name="x"
      body[1]: PropertyDefinition[14,17]
        key: PrivateIdentifier[14,16] name="y"
  body[1]: ClassDeclaration[21,48]
    id: Identifier[27,28] name="B"
    body: ClassBody[29,48]
      body[0]: PropertyDefinition[31,38]
        key: PrivateIdentifier[31,33] name="x"
        value: Literal[36,37] value=0 raw="0"
      body[1]: PropertyDefinition[39,46]
        key: PrivateIdentifier[39,41] name="y"
        value: Literal[44,45] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class A {
  #x;
  #y;
}

class B {
  #x=0;
  #y=1;
}
```

## prints {"mode":"minify"}: code

```
class A{#x;#y}class B{#x=0;#y=1}
```

## prints {"mode":"copy"}: code

```
class A { #x; #y; }

class B { #x = 0; #y = 1; }

```

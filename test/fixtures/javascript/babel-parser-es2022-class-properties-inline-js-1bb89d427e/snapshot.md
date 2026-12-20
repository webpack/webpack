## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] ;[11,12] name[13,14] ;[14,15] }[16,17] class[19,24] name[25,26] {[27,28] name[29,30] =[31,32] num[33,34] ;[34,35] name[36,37] =[38,39] num[40,41] ;[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ClassDeclaration[0,17]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,17]
      body[0]: PropertyDefinition[10,12]
        key: Identifier[10,11] name="x"
      body[1]: PropertyDefinition[13,15]
        key: Identifier[13,14] name="y"
  body[1]: ClassDeclaration[19,44]
    id: Identifier[25,26] name="B"
    body: ClassBody[27,44]
      body[0]: PropertyDefinition[29,35]
        key: Identifier[29,30] name="x"
        value: Literal[33,34] value=0 raw="0"
      body[1]: PropertyDefinition[36,42]
        key: Identifier[36,37] name="y"
        value: Literal[40,41] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class A {
  x;
  y;
}

class B {
  x=0;
  y=1;
}
```

## prints {"mode":"minify"}: code

```
class A{x;y}class B{x=0;y=1}
```

## prints {"mode":"copy"}: code

```
class A { x; y; }

class B { x = 0; y = 1; }

```

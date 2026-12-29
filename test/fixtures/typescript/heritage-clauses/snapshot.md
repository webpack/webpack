## blanks: code

```
class A extends B    {}
class D extends E.F                         {}
class L    extends N    {}
class O              {}
;                               

```

## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[21,22] }[22,23] class[24,29] name[30,31] extends[32,39] name[40,41] .[41,42] name[42,43] {[68,69] }[69,70] class[71,76] name[77,78] extends[82,89] name[90,91] {[95,96] }[96,97] class[98,103] name[104,105] {[119,120] }[120,121] ;[122,123] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
  body[0]: ClassDeclaration[0,23]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[21,23]
  body[1]: ClassDeclaration[24,70]
    id: Identifier[30,31] name="D"
    superClass: MemberExpression[40,43]
      object: Identifier[40,41] name="E"
      property: Identifier[42,43] name="F"
    body: ClassBody[68,70]
  body[2]: ClassDeclaration[71,97]
    id: Identifier[77,78] name="L"
    superClass: Identifier[90,91] name="N"
    body: ClassBody[95,97]
  body[3]: ClassDeclaration[98,121]
    id: Identifier[104,105] name="O"
    body: ClassBody[119,121]
```

## prints {"mode":"beautify"}: code

```
class A extends B {}
class D extends E.F {}
class L extends N {}
class O {}
```

## prints {"mode":"minify"}: code

```
class A extends B{}class D extends E.F{}class L extends N{}class O{}
```

## prints {"mode":"copy"}: code

```
class A extends B    {}
class D extends E.F                         {}
class L    extends N    {}
class O              {}
;                               

```

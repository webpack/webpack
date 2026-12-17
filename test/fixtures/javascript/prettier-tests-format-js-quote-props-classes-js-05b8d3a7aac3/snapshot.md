## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] =[14,15] string[16,19|17,18]="a" }[20,21] ;[21,22] class[24,29] name[30,31] {[32,33] string[36,39|37,38]="b" =[40,41] string[42,45|43,44]="b" }[46,47] ;[47,48] class[50,55] name[56,57] {[58,59] name[62,64] =[65,66] string[67,71|68,70]="c1" string[74,78|75,77]="c2" =[79,80] string[81,85|82,84]="c2" }[86,87] ;[87,88] class[90,95] name[96,97] {[98,99] name[102,104] =[105,106] string[107,111|108,110]="d1" string[114,119|115,118]="d-2" =[120,121] string[122,126|123,125]="d2" }[127,128] ;[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: ClassDeclaration[0,21]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,21]
      body: PropertyDefinition[12,19]
        key: Identifier[12,13] name="a"
        value: Literal[16,19] value="a" raw="\"a\""
  body[1]: EmptyStatement[21,22]
  body[2]: ClassDeclaration[24,47]
    id: Identifier[30,31] name="B"
    body: ClassBody[32,47]
      body: PropertyDefinition[36,45]
        key: Literal[36,39] value="b" raw="'b'"
        value: Literal[42,45] value="b" raw="\"b\""
  body[3]: EmptyStatement[47,48]
  body[4]: ClassDeclaration[50,87]
    id: Identifier[56,57] name="C"
    body: ClassBody[58,87]
      body[0]: PropertyDefinition[62,71]
        key: Identifier[62,64] name="c1"
        value: Literal[67,71] value="c1" raw="\"c1\""
      body[1]: PropertyDefinition[74,85]
        key: Literal[74,78] value="c2" raw="'c2'"
        value: Literal[81,85] value="c2" raw="\"c2\""
  body[5]: EmptyStatement[87,88]
  body[6]: ClassDeclaration[90,128]
    id: Identifier[96,97] name="D"
    body: ClassBody[98,128]
      body[0]: PropertyDefinition[102,111]
        key: Identifier[102,104] name="d1"
        value: Literal[107,111] value="d1" raw="\"d1\""
      body[1]: PropertyDefinition[114,126]
        key: Literal[114,119] value="d-2" raw="'d-2'"
        value: Literal[122,126] value="d2" raw="\"d2\""
  body[7]: EmptyStatement[128,129]
```

## prints {"mode":"beautify"}: code

```
class A {
  a="a";
}

class B {
  b="b";
}

class C {
  c1="c1";
  c2="c2";
}

class D {
  d1="d1";
  "d-2"="d2";
}
```

## prints {"mode":"minify"}: code

```
class A{a="a"}class B{b="b"}class C{c1="c1";c2="c2"}class D{d1="d1";"d-2"="d2"}
```

## prints {"mode":"copy"}: code

```
class A {
  a = "a"
};

class B {
  'b' = "b"
};

class C {
  c1 = "c1"
  'c2' = "c2"
};

class D {
  d1 = "d1"
  'd-2' = "d2"
};

```

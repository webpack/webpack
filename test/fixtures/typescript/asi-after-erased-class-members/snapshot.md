## blanks: code

```
class A { x
;                
}
class B { a = 1
;        
[1]() {} }
class C { ;          *n() {} }

```

## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] ;[12,13] }[30,31] class[32,37] name[38,39] {[40,41] name[42,43] =[44,45] num[46,47] ;[48,49] [[58,59] num[59,60] ][60,61] ([61,62] )[62,63] {[64,65] }[65,66] }[67,68] class[69,74] name[75,76] {[77,78] ;[79,80] *[90,91] name[91,92] ([92,93] )[93,94] {[95,96] }[96,97] }[98,99] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body[0]: ClassDeclaration[0,31]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,31]
      body: PropertyDefinition[10,11]
        key: Identifier[10,11] name="x"
  body[1]: ClassDeclaration[32,68]
    id: Identifier[38,39] name="B"
    body: ClassBody[40,68]
      body[0]: PropertyDefinition[42,47]
        key: Identifier[42,43] name="a"
        value: Literal[46,47] value=1 raw="1"
      body[1]: MethodDefinition[58,66] computed kind="method"
        key: Literal[59,60] value=1 raw="1"
        value: FunctionExpression[61,66]
          body: BlockStatement[64,66]
  body[2]: ClassDeclaration[69,99]
    id: Identifier[75,76] name="C"
    body: ClassBody[77,99]
      body: MethodDefinition[90,97] kind="method"
        key: Identifier[91,92] name="n"
        value: FunctionExpression[92,97] generator
          body: BlockStatement[95,97]
```

## prints {"mode":"beautify"}: code

```
class A {
  x;
}
class B {
  a=1;
  [1]() {}
}
class C {
  * n() {}
}
```

## prints {"mode":"minify"}: code

```
class A{x}class B{a=1;[1](){}}class C{*n(){}}
```

## prints {"mode":"copy"}: code

```
class A { x
;                
}
class B { a = 1
;        
[1]() {} }
class C { ;          *n() {} }

```

## writes TypeScript's nodes: tree

```
Program[0,100] sourceType="module"
  body[0]: ClassDeclaration[0,31]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,31]
      body[0]: PropertyDefinition[10,11]
        key: Identifier[10,11] name="x"
      body[1]: PropertyDefinition[12,29] declare
        key: Identifier[20,21] name="y"
        typeAnnotation: TSTypeAnnotation[21,29]
          typeAnnotation: TSStringKeyword[23,29]
  body[1]: ClassDeclaration[32,68]
    id: Identifier[38,39] name="B"
    body: ClassBody[40,68]
      body[0]: PropertyDefinition[42,47]
        key: Identifier[42,43] name="a"
        value: Literal[46,47] value=1 raw="1"
      body[1]: MethodDefinition[48,57] kind="method"
        key: Identifier[48,49] name="m"
        value: TSEmptyBodyFunctionExpression[49,57]
          returnType: TSTypeAnnotation[51,57]
            typeAnnotation: TSVoidKeyword[53,57]
      body[2]: MethodDefinition[58,66] computed kind="method"
        key: Literal[59,60] value=1 raw="1"
        value: FunctionExpression[61,66]
          body: BlockStatement[64,66]
  body[2]: ClassDeclaration[69,99]
    id: Identifier[75,76] name="C"
    body: ClassBody[77,99]
      body[0]: PropertyDefinition[79,89] declare
        key: Identifier[87,88] name="x"
      body[1]: MethodDefinition[90,97] kind="method"
        key: Identifier[91,92] name="n"
        value: FunctionExpression[92,97] generator
          body: BlockStatement[95,97]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class A {
  x;
  declare y: string;
}
class B {
  a = 1;
  m(): void;
  [1]() {}
}
class C {
  declare x;
  * n() {}
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class A{x;declare y:string}class B{a=1;m():void;[1](){}}class C{declare x;*n(){}}
```

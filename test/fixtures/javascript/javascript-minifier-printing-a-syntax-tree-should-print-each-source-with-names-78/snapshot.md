## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] ([16,17] name[17,18] ,[18,19] name[20,21] )[21,22] {[23,24] }[24,25] class[26,31] name[32,33] extends[34,41] ([42,43] name[43,44] ?[45,46] name[47,48] :[49,50] name[51,52] )[52,53] {[54,55] }[55,56] class[57,62] name[63,64] extends[65,72] name[73,74] .[74,75] name[75,76] {[77,78] }[78,79] class[80,85] name[86,87] extends[88,95] class[96,101] {[102,103] }[103,104] {[105,106] }[106,107] class[108,113] name[114,115] extends[116,123] function[124,132] ([133,134] )[134,135] {[136,137] }[137,138] {[139,140] }[140,141] class[142,147] name[148,149] {[150,151] }[151,152] class[153,158] name[159,160] extends[161,168] ([169,170] name[170,171] =[172,173] name[174,175] )[175,176] {[177,178] }[178,179] class[180,185] name[186,187] extends[188,195] name[196,197] ([197,198] )[198,199] {[200,201] }[201,202] class[203,208] name[209,210] extends[211,218] ([219,220] +/-[220,221] name[221,222] )[222,223] {[224,225] }[225,226] end=226
```

## parses: tree

```
Program[0,226] sourceType="module"
  body[0]: ClassDeclaration[0,25]
    id: Identifier[6,7] name="A"
    superClass: SequenceExpression[17,21]
      expressions[0]: Identifier[17,18] name="a"
      expressions[1]: Identifier[20,21] name="b"
    body: ClassBody[23,25]
  body[1]: ClassDeclaration[26,56]
    id: Identifier[32,33] name="B"
    superClass: ConditionalExpression[43,52]
      test: Identifier[43,44] name="a"
      consequent: Identifier[47,48] name="b"
      alternate: Identifier[51,52] name="c"
    body: ClassBody[54,56]
  body[2]: ClassDeclaration[57,79]
    id: Identifier[63,64] name="C"
    superClass: MemberExpression[73,76]
      object: Identifier[73,74] name="B"
      property: Identifier[75,76] name="c"
    body: ClassBody[77,79]
  body[3]: ClassDeclaration[80,107]
    id: Identifier[86,87] name="D"
    superClass: ClassExpression[96,104]
      body: ClassBody[102,104]
    body: ClassBody[105,107]
  body[4]: ClassDeclaration[108,141]
    id: Identifier[114,115] name="E"
    superClass: FunctionExpression[124,138]
      body: BlockStatement[136,138]
    body: ClassBody[139,141]
  body[5]: ClassDeclaration[142,152]
    id: Identifier[148,149] name="F"
    body: ClassBody[150,152]
  body[6]: ClassDeclaration[153,179]
    id: Identifier[159,160] name="G"
    superClass: AssignmentExpression[170,175] operator="="
      left: Identifier[170,171] name="a"
      right: Identifier[174,175] name="b"
    body: ClassBody[177,179]
  body[7]: ClassDeclaration[180,202]
    id: Identifier[186,187] name="H"
    superClass: CallExpression[196,199]
      callee: Identifier[196,197] name="a"
    body: ClassBody[200,202]
  body[8]: ClassDeclaration[203,226]
    id: Identifier[209,210] name="I"
    superClass: UnaryExpression[220,222] prefix operator="-"
      argument: Identifier[221,222] name="a"
    body: ClassBody[224,226]
```

## prints {"mode":"beautify"}: code

```
class A extends(a, b){}
class B extends(a ? b : c){}
class C extends B.c {}
class D extends class {} {}
class E extends function () {} {}
class F {}
class G extends(a = b){}
class H extends(a()){}
class I extends(-a){}
```

## prints {"mode":"minify"}: code

```
class A extends(a,b){}class B extends(a?b:c){}class C extends B.c{}class D extends class{}{}class E extends function(){}{}class F{}class G extends(a=b){}class H extends(a()){}class I extends(-a){}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
class A extends(a,b){}class B extends(a?b:c){}class C extends B.c{}class D extends class{}{}class E extends function(){}{}class F{}class G extends(a=b){}class H extends(a()){}class I extends(-a){}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
class A extends(a,b){}class B extends(a?b:c){}class C extends B.c{}class D extends class{}{}class E extends function(){}{}class F{}class G extends(a=b){}class H extends(a()){}class I extends(-a){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
class A extends(a,b){}class B extends(a?b:c){}class C extends B.c{}class D extends class{}{}class E extends function(){}{}class F{}class G extends(a=b){}class H extends(a()){}class I extends(-a){}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
class A extends(a,b){}class B extends(a?b:c){}class C extends B.c{}class D extends class{}{}class E extends function(){}{}class F{}class G extends(a=b){}class H extends(a()){}class I extends(-a){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
class A extends(a,b){}class B extends(a?b:c){}class C extends B.c{}class D extends class{}{}class E extends function(){}{}class F{}class G extends(a=b){}class H extends(a()){}class I extends(-a){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
class A extends(a,b){}class B extends(a?b:c){}class C extends B.c{}class D extends class{}{}class E extends function(){}{}class F{}class G extends(a=b){}class H extends(a()){}class I extends(-a){}
```

## prints {"mode":"copy"}: code

```
class A extends (a, b) {} class B extends (a ? b : c) {} class C extends B.c {} class D extends class {} {} class E extends function () {} {} class F {} class G extends (a = b) {} class H extends a() {} class I extends (-a) {}
```

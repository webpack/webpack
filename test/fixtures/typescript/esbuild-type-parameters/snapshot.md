## blanks: code

```
;                 
;              
function f  () {}
class Empty   {}
f  ();
class Repeated                      {}
class Mixed                 {}
class Alternate                 {}
class Last                 {}

```

## tokenizes: tokens

```
;[0,1] ;[19,20] function[35,43] name[44,45] ([47,48] )[48,49] {[50,51] }[51,52] class[53,58] name[59,64] {[67,68] }[68,69] name[70,71] ([73,74] )[74,75] ;[75,76] class[77,82] name[83,91] {[113,114] }[114,115] class[116,121] name[122,127] {[144,145] }[145,146] class[147,152] name[153,162] {[179,180] }[180,181] class[182,187] name[188,192] {[209,210] }[210,211] end=212
```

## parses: tree

```
Program[0,212] sourceType="module"
  body[0]: FunctionDeclaration[35,52]
    id: Identifier[44,45] name="f"
    body: BlockStatement[50,52]
  body[1]: ClassDeclaration[53,69]
    id: Identifier[59,64] name="Empty"
    body: ClassBody[67,69]
  body[2]: ExpressionStatement[70,76]
    expression: CallExpression[70,75]
      callee: Identifier[70,71] name="f"
  body[3]: ClassDeclaration[77,115]
    id: Identifier[83,91] name="Repeated"
    body: ClassBody[113,115]
  body[4]: ClassDeclaration[116,146]
    id: Identifier[122,127] name="Mixed"
    body: ClassBody[144,146]
  body[5]: ClassDeclaration[147,181]
    id: Identifier[153,162] name="Alternate"
    body: ClassBody[179,181]
  body[6]: ClassDeclaration[182,211]
    id: Identifier[188,192] name="Last"
    body: ClassBody[209,211]
```

## prints {"mode":"beautify"}: code

```
function f() {}
class Empty {}
f();
class Repeated {}
class Mixed {}
class Alternate {}
class Last {}
```

## prints {"mode":"minify"}: code

```
function f(){}class Empty{}f();class Repeated{}class Mixed{}class Alternate{}class Last{}
```

## prints {"mode":"copy"}: code

```
;                 
;              
function f  () {}
class Empty   {}
f  ();
class Repeated                      {}
class Mixed                 {}
class Alternate                 {}
class Last                 {}

```

## writes TypeScript's nodes: errors

```
error[14,15]:unexpected-token
```

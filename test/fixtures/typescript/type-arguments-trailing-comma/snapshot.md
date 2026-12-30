## blanks: code

```
let a       ;
let b            ;
let c                   ;
let d              ;
f    ();
new F    ();
f    `x`;
g?.    ();
const h = f    ;
class I extends B                      {}
;                           

```

## writes TypeScript's nodes: tree

```
Program[0,211] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="let"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,12] name="a"
        typeAnnotation: TSTypeAnnotation[5,12]
          typeAnnotation: TSTypeReference[7,12]
            typeName: Identifier[7,8] name="A"
            typeArguments: TSTypeParameterInstantiation[8,12]
              params: TSTypeReference[9,10]
                typeName: Identifier[9,10] name="T"
  body[1]: VariableDeclaration[14,32] kind="let"
    declarations: VariableDeclarator[18,31]
      id: Identifier[18,31] name="b"
        typeAnnotation: TSTypeAnnotation[19,31]
          typeAnnotation: TSTypeReference[21,31]
            typeName: TSQualifiedName[21,24]
              left: Identifier[21,22] name="A"
              right: Identifier[23,24] name="B"
            typeArguments: TSTypeParameterInstantiation[24,31]
              params[0]: TSTypeReference[25,26]
                typeName: Identifier[25,26] name="T"
              params[1]: TSTypeReference[28,29]
                typeName: Identifier[28,29] name="U"
  body[2]: VariableDeclaration[33,58] kind="let"
    declarations: VariableDeclarator[37,57]
      id: Identifier[37,57] name="c"
        typeAnnotation: TSTypeAnnotation[38,57]
          typeAnnotation: TSImportType[40,57]
            source: Literal[47,50] value="a" raw="\"a\""
            qualifier: Identifier[52,53] name="B"
            typeArguments: TSTypeParameterInstantiation[53,57]
              params: TSTypeReference[54,55]
                typeName: Identifier[54,55] name="T"
  body[3]: VariableDeclaration[59,79] kind="let"
    declarations: VariableDeclarator[63,78]
      id: Identifier[63,78] name="d"
        typeAnnotation: TSTypeAnnotation[64,78]
          typeAnnotation: TSTypeQuery[66,78]
            exprName: Identifier[73,74] name="e"
            typeArguments: TSTypeParameterInstantiation[74,78]
              params: TSTypeReference[75,76]
                typeName: Identifier[75,76] name="T"
  body[4]: ExpressionStatement[80,88]
    expression: CallExpression[80,87]
      callee: Identifier[80,81] name="f"
      typeArguments: TSTypeParameterInstantiation[81,85]
        params: TSTypeReference[82,83]
          typeName: Identifier[82,83] name="T"
  body[5]: ExpressionStatement[89,101]
    expression: NewExpression[89,100]
      callee: Identifier[93,94] name="F"
      typeArguments: TSTypeParameterInstantiation[94,98]
        params: TSTypeReference[95,96]
          typeName: Identifier[95,96] name="T"
  body[6]: ExpressionStatement[102,111]
    expression: TaggedTemplateExpression[102,110]
      tag: Identifier[102,103] name="f"
      typeArguments: TSTypeParameterInstantiation[103,107]
        params: TSTypeReference[104,105]
          typeName: Identifier[104,105] name="T"
      quasi: TemplateLiteral[107,110]
        quasis: TemplateElement[108,109] value={"raw":"x","cooked":"x"} tail
  body[7]: ExpressionStatement[112,122]
    expression: ChainExpression[112,121]
      expression: CallExpression[112,121] optional
        callee: Identifier[112,113] name="g"
        typeArguments: TSTypeParameterInstantiation[115,119]
          params: TSTypeReference[116,117]
            typeName: Identifier[116,117] name="T"
  body[8]: VariableDeclaration[123,139] kind="const"
    declarations: VariableDeclarator[129,138]
      id: Identifier[129,130] name="h"
      init: TSInstantiationExpression[133,138]
        expression: Identifier[133,134] name="f"
        typeArguments: TSTypeParameterInstantiation[134,138]
          params: TSTypeReference[135,136]
            typeName: Identifier[135,136] name="T"
  body[9]: ClassDeclaration[140,181]
    id: Identifier[146,147] name="I"
    superClass: Identifier[156,157] name="B"
    superTypeArguments: TSTypeParameterInstantiation[157,161]
      params: TSTypeReference[158,159]
        typeName: Identifier[158,159] name="T"
    implements: TSClassImplements[173,178]
      expression: Identifier[173,174] name="J"
      typeArguments: TSTypeParameterInstantiation[174,178]
        params: TSTypeReference[175,176]
          typeName: Identifier[175,176] name="T"
    body: ClassBody[179,181]
  body[10]: TSInterfaceDeclaration[182,210]
    id: Identifier[192,193] name="K"
    extends: TSInterfaceHeritage[202,207]
      expression: Identifier[202,203] name="B"
      typeArguments: TSTypeParameterInstantiation[203,207]
        params: TSTypeReference[204,205]
          typeName: Identifier[204,205] name="T"
    body: TSInterfaceBody[208,210]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let a: A<T>;
let b: A.B<T, U>;
let c: import("a").B<T>;
let d: typeof e<T>;
f<T>();
new F<T>();
f<T>`x`;
g?.<T>();
const h = f<T>;
class I extends B<T> implements J<T> {}
interface K extends B<T> {}
```

## prints {"typescript":true,"mode":"minify"}: code

```
let a:A<T>;let b:A.B<T,U>;let c:import("a").B<T>;let d:typeof e<T>;f<T>();new F<T>();f<T>`x`;g?.<T>();const h=f<T>;class I extends B<T>implements J<T>{}interface K extends B<T>{}
```

## tokenizes: tokens

```
name[0,3] name[4,5] ;[12,13] name[14,17] name[18,19] ;[31,32] name[33,36] name[37,38] ;[57,58] name[59,62] name[63,64] ;[78,79] name[80,81] ([85,86] )[86,87] ;[87,88] new[89,92] name[93,94] ([98,99] )[99,100] ;[100,101] name[102,103] `[107,108] template[108,109] `[109,110] ;[110,111] name[112,113] ?.[113,115] ([119,120] )[120,121] ;[121,122] const[123,128] name[129,130] =[131,132] name[133,134] ;[138,139] class[140,145] name[146,147] extends[148,155] name[156,157] {[179,180] }[180,181] ;[182,183] end=211
```

## parses: tree

```
Program[0,211] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[14,32] kind="let"
    declarations: VariableDeclarator[18,19]
      id: Identifier[18,19] name="b"
  body[2]: VariableDeclaration[33,58] kind="let"
    declarations: VariableDeclarator[37,38]
      id: Identifier[37,38] name="c"
  body[3]: VariableDeclaration[59,79] kind="let"
    declarations: VariableDeclarator[63,64]
      id: Identifier[63,64] name="d"
  body[4]: ExpressionStatement[80,88]
    expression: CallExpression[80,87]
      callee: Identifier[80,81] name="f"
  body[5]: ExpressionStatement[89,101]
    expression: NewExpression[89,100]
      callee: Identifier[93,94] name="F"
  body[6]: ExpressionStatement[102,111]
    expression: TaggedTemplateExpression[102,110]
      tag: Identifier[102,103] name="f"
      quasi: TemplateLiteral[107,110]
        quasis: TemplateElement[108,109] value={"raw":"x","cooked":"x"} tail
  body[7]: ExpressionStatement[112,122]
    expression: ChainExpression[112,121]
      expression: CallExpression[112,121] optional
        callee: Identifier[112,113] name="g"
  body[8]: VariableDeclaration[123,139] kind="const"
    declarations: VariableDeclarator[129,134]
      id: Identifier[129,130] name="h"
      init: Identifier[133,134] name="f"
  body[9]: ClassDeclaration[140,181]
    id: Identifier[146,147] name="I"
    superClass: Identifier[156,157] name="B"
    body: ClassBody[179,181]
```

## prints {"mode":"beautify"}: code

```
let a;
let b;
let c;
let d;
f();
new F();
f`x`;
g?.();
const h = f;
class I extends B {}
```

## prints {"mode":"minify"}: code

```
let a;let b;let c;let d;f();new F;f`x`;g?.();const h=f;class I extends B{}
```

## prints {"mode":"copy"}: code

```
let a       ;
let b            ;
let c                   ;
let d              ;
f    ();
new F    ();
f    `x`;
g?.    ();
const h = f    ;
class I extends B                      {}
;                           

```

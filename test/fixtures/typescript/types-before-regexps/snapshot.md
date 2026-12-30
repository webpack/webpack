## blanks: code

```
;                 
/re/.test("a");
;                 
/re/g.exec("b");
class Stray { ; new        ; ; }
let signature                                              ;
;                       
;              

```

## writes TypeScript's nodes: tree

```
Program[0,206] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,18]
    id: Identifier[5,9] name="Line"
    typeAnnotation: TSStringKeyword[12,18]
  body[1]: ExpressionStatement[19,34]
    expression: CallExpression[19,33]
      callee: MemberExpression[19,28]
        object: Literal[19,23] raw="/re/"
        property: Identifier[24,28] name="test"
      arguments: Literal[29,32] value="a" raw="\"a\""
  body[2]: TSInterfaceDeclaration[35,53]
    id: Identifier[45,50] name="Empty"
    body: TSInterfaceBody[51,53]
  body[3]: ExpressionStatement[54,70]
    expression: CallExpression[54,69]
      callee: MemberExpression[54,64]
        object: Literal[54,59] raw="/re/g"
        property: Identifier[60,64] name="exec"
      arguments: Literal[65,68] value="b" raw="\"b\""
  body[4]: ClassDeclaration[71,103]
    id: Identifier[77,82] name="Stray"
    body: ClassBody[83,103]
      body: PropertyDefinition[87,99]
        key: Identifier[87,90] name="new"
        typeAnnotation: TSTypeAnnotation[90,98]
          typeAnnotation: TSStringKeyword[92,98]
  body[5]: VariableDeclaration[104,164] kind="let"
    declarations: VariableDeclarator[108,163]
      id: Identifier[108,163] name="signature"
        typeAnnotation: TSTypeAnnotation[117,163]
          typeAnnotation: TSTypeLiteral[119,163]
            members[0]: TSPropertySignature[121,133]
              key: Identifier[121,124] name="new"
              typeAnnotation: TSTypeAnnotation[124,132]
                typeAnnotation: TSStringKeyword[126,132]
            members[1]: TSIndexSignature[134,148]
              parameters: Identifier[135,146] name="key"
                typeAnnotation: TSTypeAnnotation[138,146]
                  typeAnnotation: TSStringKeyword[140,146]
            members[2]: TSMethodSignature[149,161] optional kind="method"
              key: Identifier[149,152] name="new"
              returnType: TSTypeAnnotation[155,161]
                typeAnnotation: TSVoidKeyword[157,161]
  body[6]: TSTypeAliasDeclaration[165,189]
    id: Identifier[170,179] name="satisfies"
    typeAnnotation: TSStringKeyword[182,188]
  body[7]: TSTypeAliasDeclaration[190,205]
    id: Identifier[195,197] name="as"
    typeParameters: TSTypeParameterDeclaration[197,200]
      params: TSTypeParameter[198,199]
        name: Identifier[198,199] name="T"
    typeAnnotation: TSTypeReference[203,204]
      typeName: Identifier[203,204] name="T"
```

## tokenizes: tokens

```
;[0,1] regexp[19,23|20,22]=/re/ .[23,24] name[24,28] ([28,29] string[29,32|30,31]="a" )[32,33] ;[33,34] ;[35,36] regexp[54,59|55,57|58,59]=/re/g .[59,60] name[60,64] ([64,65] string[65,68|66,67]="b" )[68,69] ;[69,70] class[71,76] name[77,82] {[83,84] ;[85,86] new[87,90] ;[98,99] ;[100,101] }[102,103] name[104,107] name[108,117] ;[163,164] ;[165,166] ;[190,191] end=206
```

## parses: tree

```
Program[0,206] sourceType="module"
  body[0]: ExpressionStatement[19,34]
    expression: CallExpression[19,33]
      callee: MemberExpression[19,28]
        object: Literal[19,23] raw="/re/"
        property: Identifier[24,28] name="test"
      arguments: Literal[29,32] value="a" raw="\"a\""
  body[1]: ExpressionStatement[54,70]
    expression: CallExpression[54,69]
      callee: MemberExpression[54,64]
        object: Literal[54,59] raw="/re/g"
        property: Identifier[60,64] name="exec"
      arguments: Literal[65,68] value="b" raw="\"b\""
  body[2]: ClassDeclaration[71,103]
    id: Identifier[77,82] name="Stray"
    body: ClassBody[83,103]
      body: PropertyDefinition[87,99]
        key: Identifier[87,90] name="new"
  body[3]: VariableDeclaration[104,164] kind="let"
    declarations: VariableDeclarator[108,117]
      id: Identifier[108,117] name="signature"
```

## prints {"mode":"beautify"}: code

```
/re/.test("a");
/re/g.exec("b");
class Stray {
  new;
}
let signature;
```

## prints {"mode":"minify"}: code

```
/re/.test("a");/re/g.exec("b");class Stray{new}let signature;
```

## prints {"mode":"copy"}: code

```
;                 
/re/.test("a");
;                 
/re/g.exec("b");
class Stray { ; new        ; ; }
let signature                                              ;
;                       
;              

```

## prints {"typescript":true,"mode":"beautify"}: code

```
type Line = string;
/re/.test("a");
interface Empty {}
/re/g.exec("b");
class Stray {
  new: string;
}
let signature: { new: string; [key: string]; new?(): void };
type satisfies = string;
type as<T> = T;
```

## prints {"typescript":true,"mode":"minify"}: code

```
type Line=string;/re/.test("a");interface Empty{}/re/g.exec("b");class Stray{new:string}let signature:{new:string;[key:string];new?():void};type satisfies=string;type as<T>=T;
```

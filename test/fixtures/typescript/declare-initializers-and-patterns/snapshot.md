## blanks: code

```
;                                          
;                             
;                                               
;                                                
;                           
;                                  
;                                                                       
;                                              
const after = 1;

```

## writes TypeScript's nodes: tree

```
Program[0,377] sourceType="module"
  body[0]: VariableDeclaration[0,43] declare kind="const"
    declarations[0]: VariableDeclarator[14,31]
      id: Identifier[14,21] name="literal"
      init: Literal[24,31] value="value" raw="\"value\""
    declarations[1]: VariableDeclarator[33,42]
      id: Identifier[33,38] name="count"
      init: Literal[41,42] value=2 raw="2"
  body[1]: VariableDeclaration[44,74] declare kind="let"
    declarations: VariableDeclarator[56,73] definite
      id: Identifier[56,73] name="definite"
        typeAnnotation: TSTypeAnnotation[65,73]
          typeAnnotation: TSNumberKeyword[67,73]
  body[2]: VariableDeclaration[75,123] declare kind="const"
    declarations: VariableDeclarator[89,122]
      id: ArrayPattern[89,122]
        elements[0]: Identifier[90,95] name="first"
        elements[1]: Identifier[97,103] name="second"
        typeAnnotation: TSTypeAnnotation[104,122]
          typeAnnotation: TSTupleType[106,122]
            elementTypes[0]: TSNumberKeyword[107,113]
            elementTypes[1]: TSNumberKeyword[115,121]
  body[3]: VariableDeclaration[124,173] declare kind="const"
    declarations: VariableDeclarator[138,172]
      id: ObjectPattern[138,172]
        properties[0]: Property[140,141] shorthand kind="init"
          key: Identifier[140,141] name="a"
          value: Identifier[140,141] name="a"
        properties[1]: Property[143,144] shorthand kind="init"
          key: Identifier[143,144] name="b"
          value: Identifier[143,144] name="b"
        typeAnnotation: TSTypeAnnotation[146,172]
          typeAnnotation: TSTypeLiteral[148,172]
            members[0]: TSPropertySignature[150,160]
              key: Identifier[150,151] name="a"
              typeAnnotation: TSTypeAnnotation[151,159]
                typeAnnotation: TSNumberKeyword[153,159]
            members[1]: TSPropertySignature[161,170]
              key: Identifier[161,162] name="b"
              typeAnnotation: TSTypeAnnotation[162,170]
                typeAnnotation: TSNumberKeyword[164,170]
  body[4]: TSInterfaceDeclaration[174,202] declare
    id: Identifier[192,199] name="Ambient"
    body: TSInterfaceBody[200,202]
  body[5]: TSTypeAliasDeclaration[203,238] declare
    id: Identifier[216,228] name="AmbientAlias"
    typeAnnotation: TSStringKeyword[231,237]
  body[6]: ClassDeclaration[239,311] declare
    id: Identifier[253,260] name="Derived"
    superClass: Identifier[269,273] name="Base"
    superTypeArguments: TSTypeParameterInstantiation[273,283]
      params: TSArrayType[274,282]
        elementType: TSStringKeyword[274,280]
    implements: TSClassImplements[295,308]
      expression: Identifier[295,300] name="Thing"
      typeArguments: TSTypeParameterInstantiation[300,308]
        params: TSNumberKeyword[301,307]
    body: ClassBody[309,311]
  body[7]: ClassDeclaration[312,359] declare
    id: Identifier[326,333] name="Generic"
    typeParameters: TSTypeParameterDeclaration[333,356]
      params: TSTypeParameter[334,355]
        name: Identifier[334,335] name="T"
        constraint: TSObjectKeyword[344,350]
        default: TSTypeLiteral[353,355]
    body: ClassBody[357,359]
  body[8]: VariableDeclaration[360,376] kind="const"
    declarations: VariableDeclarator[366,375]
      id: Identifier[366,371] name="after"
      init: Literal[374,375] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
declare const literal = "value", count = 2;
declare let definite!: number;
declare const [first, second]: [number, number];
declare const { a, b }: { a: number; b: number };
declare interface Ambient {}
declare type AmbientAlias = string;
declare class Derived extends Base<string[]> implements Thing<number> {}
declare class Generic<T extends object = {}> {}
const after = 1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
declare const literal="value",count=2;declare let definite!:number;declare const[first,second]:[number,number];declare const{a,b}:{a:number;b:number};declare interface Ambient{}declare type AmbientAlias=string;declare class Derived extends Base<string[]>implements Thing<number>{}declare class Generic<T extends object={}>{}const after=1;
```

## tokenizes: tokens

```
;[0,1] ;[44,45] ;[75,76] ;[124,125] ;[174,175] ;[203,204] ;[239,240] ;[312,313] const[360,365] name[366,371] =[372,373] num[374,375] ;[375,376] end=377
```

## parses: tree

```
Program[0,377] sourceType="module"
  body: VariableDeclaration[360,376] kind="const"
    declarations: VariableDeclarator[366,375]
      id: Identifier[366,371] name="after"
      init: Literal[374,375] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const after = 1;
```

## prints {"mode":"minify"}: code

```
const after=1;
```

## prints {"mode":"copy"}: code

```
;                                          
;                             
;                                               
;                                                
;                           
;                                  
;                                                                       
;                                              
const after = 1;

```

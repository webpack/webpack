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
;                       
;               
;                         
;               
;                  
;                    
;                                 
;                        
;                           

```

## writes TypeScript's nodes: tree

```
Program[0,474] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,67]
    id: Identifier[5,6] name="A"
    typeAnnotation: TSFunctionType[9,66]
      params: ObjectPattern[10,60]
        properties[0]: Property[12,13] shorthand kind="init"
          key: Identifier[12,13] name="a"
          value: Identifier[12,13] name="a"
        properties[1]: Property[15,23] kind="init"
          key: Identifier[15,16] name="b"
          value: ObjectPattern[18,23]
            properties: Property[20,21] shorthand kind="init"
              key: Identifier[20,21] name="c"
              value: Identifier[20,21] name="c"
        properties[2]: Property[25,31] kind="init"
          key: Literal[25,28] value="d" raw="\"d\""
          value: Identifier[30,31] name="e"
        properties[3]: Property[33,43] computed kind="init"
          key: Identifier[34,35] name="f"
          value: AssignmentPattern[38,43]
            left: Identifier[38,39] name="g"
            right: Literal[42,43] value=1 raw="1"
        properties[4]: Property[45,49] kind="init"
          key: Literal[45,46] value=2 raw="2"
          value: Identifier[48,49] name="h"
        properties[5]: RestElement[51,55]
          argument: Identifier[54,55] name="i"
        typeAnnotation: TSTypeAnnotation[57,60]
          typeAnnotation: TSTypeReference[59,60]
            typeName: Identifier[59,60] name="J"
      returnType: TSTypeAnnotation[62,66]
        typeAnnotation: TSTypeReference[65,66]
          typeName: Identifier[65,66] name="K"
  body[1]: TSTypeAliasDeclaration[68,122]
    id: Identifier[73,74] name="B"
    typeAnnotation: TSFunctionType[77,121]
      params: ArrayPattern[78,115]
        elements[0]: Identifier[79,80] name="a"
        elements[1]: null
        elements[2]: ArrayPattern[84,87]
          elements: Identifier[85,86] name="b"
        elements[3]: ObjectPattern[89,94]
          properties: Property[91,92] shorthand kind="init"
            key: Identifier[91,92] name="c"
            value: Identifier[91,92] name="c"
        elements[4]: AssignmentPattern[96,105]
          left: Identifier[96,97] name="d"
          right: BinaryExpression[100,105] operator="+"
            left: Literal[100,101] value=1 raw="1"
            right: Literal[104,105] value=2 raw="2"
        elements[5]: RestElement[107,111]
          argument: Identifier[110,111] name="e"
        typeAnnotation: TSTypeAnnotation[112,115]
          typeAnnotation: TSTypeReference[114,115]
            typeName: Identifier[114,115] name="F"
      returnType: TSTypeAnnotation[117,121]
        typeAnnotation: TSTypeReference[120,121]
          typeName: Identifier[120,121] name="G"
  body[2]: TSTypeAliasDeclaration[123,145]
    id: Identifier[128,129] name="C"
    typeAnnotation: TSFunctionType[132,144]
      params: ObjectPattern[133,138]
        properties: Property[135,136] shorthand kind="init"
          key: Identifier[135,136] name="a"
          value: Identifier[135,136] name="a"
      returnType: TSTypeAnnotation[140,144]
        typeAnnotation: TSTypeReference[143,144]
          typeName: Identifier[143,144] name="B"
  body[3]: TSTypeAliasDeclaration[146,171]
    id: Identifier[151,152] name="D"
    typeAnnotation: TSTypeLiteral[156,169]
      members: TSPropertySignature[158,167]
        key: Identifier[158,159] name="a"
        typeAnnotation: TSTypeAnnotation[159,167]
          typeAnnotation: TSStringKeyword[161,167]
  body[4]: TSTypeAliasDeclaration[172,201]
    id: Identifier[177,178] name="E"
    typeAnnotation: TSUnionType[182,199]
      types[0]: TSTypeLiteral[182,195]
        members: TSPropertySignature[184,193]
          key: Identifier[184,185] name="a"
          typeAnnotation: TSTypeAnnotation[185,193]
            typeAnnotation: TSStringKeyword[187,193]
      types[1]: TSTypeReference[198,199]
        typeName: Identifier[198,199] name="F"
  body[5]: TSTypeAliasDeclaration[202,220]
    id: Identifier[207,208] name="G"
    typeAnnotation: TSTupleType[212,218]
      elementTypes[0]: TSTypeReference[213,214]
        typeName: Identifier[213,214] name="a"
      elementTypes[1]: TSTypeReference[216,217]
        typeName: Identifier[216,217] name="b"
  body[6]: TSTypeAliasDeclaration[221,235]
    id: Identifier[226,227] name="H"
    typeAnnotation: TSTupleType[231,233]
  body[7]: TSTypeAliasDeclaration[236,255]
    id: Identifier[241,242] name="I"
    typeAnnotation: TSFunctionType[245,254]
      params: ObjectPattern[246,248]
      returnType: TSTypeAnnotation[250,254]
        typeAnnotation: TSTypeReference[253,254]
          typeName: Identifier[253,254] name="J"
  body[8]: TSTypeAliasDeclaration[256,280]
    id: Identifier[261,262] name="K"
    typeAnnotation: TSFunctionType[265,279]
      params: Identifier[266,273] name="this"
        typeAnnotation: TSTypeAnnotation[270,273]
          typeAnnotation: TSTypeReference[272,273]
            typeName: Identifier[272,273] name="L"
      returnType: TSTypeAnnotation[275,279]
        typeAnnotation: TSTypeReference[278,279]
          typeName: Identifier[278,279] name="M"
  body[9]: TSTypeAliasDeclaration[281,297]
    id: Identifier[286,287] name="N"
    typeAnnotation: TSThisType[291,295]
  body[10]: TSTypeAliasDeclaration[298,324]
    id: Identifier[303,304] name="O"
    typeAnnotation: TSFunctionType[307,323]
      params: Identifier[308,314] name="string"
      returnType: TSTypeAnnotation[316,323]
        typeAnnotation: TSVoidKeyword[319,323]
  body[11]: TSTypeAliasDeclaration[325,341]
    id: Identifier[330,331] name="P"
    typeAnnotation: TSNullKeyword[335,339]
  body[12]: TSTypeAliasDeclaration[342,361]
    id: Identifier[347,348] name="Q"
    typeAnnotation: TSFunctionType[351,360]
      params: Identifier[352,354] name="a" optional
      returnType: TSTypeAnnotation[356,360]
        typeAnnotation: TSTypeReference[359,360]
          typeName: Identifier[359,360] name="R"
  body[13]: TSTypeAliasDeclaration[362,383]
    id: Identifier[367,368] name="S"
    typeAnnotation: TSFunctionType[371,382]
      params[0]: Identifier[372,373] name="a"
      params[1]: Identifier[375,376] name="b"
      returnType: TSTypeAnnotation[378,382]
        typeAnnotation: TSTypeReference[381,382]
          typeName: Identifier[381,382] name="T"
  body[14]: TSTypeAliasDeclaration[384,418]
    id: Identifier[389,390] name="U"
    typeAnnotation: TSTypeLiteral[394,416]
      members: TSPropertySignature[396,414] readonly
        key: Identifier[405,406] name="a"
        typeAnnotation: TSTypeAnnotation[406,414]
          typeAnnotation: TSStringKeyword[408,414]
  body[15]: TSTypeAliasDeclaration[419,444]
    id: Identifier[424,425] name="V"
    typeAnnotation: TSTypeLiteral[429,442]
      members[0]: TSPropertySignature[431,435]
        key: Literal[431,434] value="a" raw="\"a\""
      members[1]: TSPropertySignature[436,440]
        key: Identifier[436,437] name="b"
        typeAnnotation: TSTypeAnnotation[437,440]
          typeAnnotation: TSTypeReference[439,440]
            typeName: Identifier[439,440] name="c"
  body[16]: TSTypeAliasDeclaration[445,473]
    id: Identifier[450,451] name="W"
    typeAnnotation: TSIntersectionType[455,471]
      types[0]: TSTypeLiteral[455,467]
        members: TSPropertySignature[457,465]
          key: Identifier[457,458] name="a"
          typeAnnotation: TSTypeAnnotation[458,465]
            typeAnnotation: TSTypeLiteral[460,465]
              members: TSPropertySignature[462,463]
                key: Identifier[462,463] name="b"
      types[1]: TSTypeReference[470,471]
        typeName: Identifier[470,471] name="C"
```

## tokenizes: tokens

```
;[0,1] ;[68,69] ;[123,124] ;[146,147] ;[172,173] ;[202,203] ;[221,222] ;[236,237] ;[256,257] ;[281,282] ;[298,299] ;[325,326] ;[342,343] ;[362,363] ;[384,385] ;[419,420] ;[445,446] end=474
```

## parses: tree

```
Program[0,474] sourceType="module"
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
;                       
;               
;                         
;               
;                  
;                    
;                                 
;                        
;                           

```

## prints {"typescript":true,"mode":"beautify"}: code

```
type A = ({ a, b: { c }, d: e, [f]: g = 1, 2: h, ...i }: J) => K;
type B = ([a, , [b], { c }, d = 1 + 2, ...e]: F) => G;
type C = ({ a }) => B;
type D = { a: string };
type E = { a: string } | F;
type G = [a, b];
type H = [];
type I = ({}) => J;
type K = (this: L) => M;
type N = this;
type O = (string) => void;
type P = null;
type Q = (a?) => R;
type S = (a, b) => T;
type U = { readonly a: string };
type V = { a; b: c };
type W = { a: { b } } & C;
```

## prints {"typescript":true,"mode":"minify"}: code

```
type A=({a,b:{c},d:e,[f]:g=1,2:h,...i}:J)=>K;type B=([a,,[b],{c},d=1+2,...e]:F)=>G;type C=({a})=>B;type D={a:string};type E={a:string}|F;type G=[a,b];type H=[];type I=({})=>J;type K=(this:L)=>M;type N=this;type O=(string)=>void;type P=null;type Q=(a?)=>R;type S=(a,b)=>T;type U={readonly a:string};type V={a;b:c};type W={a:{b}}&C;
```

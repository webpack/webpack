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
let a     = 1;
const b = ()     => a      ;
;                            
function 𐐅(x     ) {}
class 𐐆     {
	;       𐐈    ;
	static 𐐉         ;
	;        \u0061b        ;
	static #𐐊        ;
	get 1() { return 1; }
	;                  
}

```

## writes TypeScript's nodes: tree

```
Program[0,412] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,17]
    id: Identifier[5,7] name="𐐀"
    typeAnnotation: TSNumberKeyword[10,16]
  body[1]: TSInterfaceDeclaration[18,33]
    id: Identifier[28,30] name="𐐁"
    body: TSInterfaceBody[31,33]
  body[2]: TSTypeAliasDeclaration[34,55]
    id: Identifier[39,45] name="A"
    typeAnnotation: TSStringKeyword[48,54]
  body[3]: TSTypeAliasDeclaration[56,77]
    id: Identifier[61,67] name="B"
    typeAnnotation: TSStringKeyword[70,76]
  body[4]: TSTypeAliasDeclaration[78,100]
    id: Identifier[83,90] name="CD"
    typeAnnotation: TSStringKeyword[93,99]
  body[5]: ExportNamedDeclaration[101,121] exportKind="type"
    declaration: TSTypeAliasDeclaration[108,121]
      id: Identifier[113,115] name="𐐂"
      typeAnnotation: TSTypeReference[118,120]
        typeName: Identifier[118,120] name="𐐀"
  body[6]: TSModuleDeclaration[122,145] declare kind="namespace"
    id: Identifier[140,142] name="𐐃"
    body: TSModuleBlock[143,145]
  body[7]: VariableDeclaration[146,167] declare kind="const"
    declarations: VariableDeclarator[160,166]
      id: Identifier[160,166] name="𐐄"
        typeAnnotation: TSTypeAnnotation[162,166]
          typeAnnotation: TSTypeReference[164,166]
            typeName: Identifier[164,166] name="𐐀"
  body[8]: VariableDeclaration[168,182] kind="let"
    declarations: VariableDeclarator[172,181]
      id: Identifier[172,177] name="a"
        typeAnnotation: TSTypeAnnotation[173,177]
          typeAnnotation: TSTypeReference[175,177]
            typeName: Identifier[175,177] name="𐐀"
      init: Literal[180,181] value=1 raw="1"
  body[9]: VariableDeclaration[183,211] kind="const"
    declarations: VariableDeclarator[189,210]
      id: Identifier[189,190] name="b"
      init: ArrowFunctionExpression[193,210] expression
        returnType: TSTypeAnnotation[195,199]
          typeAnnotation: TSTypeReference[197,199]
            typeName: Identifier[197,199] name="𐐀"
        body: TSAsExpression[203,210]
          expression: Identifier[203,204] name="a"
          typeAnnotation: TSTypeReference[208,210]
            typeName: Identifier[208,210] name="𐐀"
  body[10]: TSDeclareFunction[212,241]
    id: Identifier[221,223] name="𐐅"
    params: Identifier[224,233] name="x"
      typeAnnotation: TSTypeAnnotation[225,233]
        typeAnnotation: TSStringKeyword[227,233]
    returnType: TSTypeAnnotation[234,240]
      typeAnnotation: TSVoidKeyword[236,240]
  body[11]: FunctionDeclaration[242,264]
    id: Identifier[251,253] name="𐐅"
    params: Identifier[254,260] name="x"
      typeAnnotation: TSTypeAnnotation[255,260]
        typeAnnotation: TSAnyKeyword[257,260]
    body: BlockStatement[262,264]
  body[12]: ClassDeclaration[265,411]
    id: Identifier[271,273] name="𐐆"
    typeParameters: TSTypeParameterDeclaration[273,277]
      params: TSTypeParameter[274,276]
        name: Identifier[274,276] name="𐐇"
    body: ClassBody[278,411]
      body[0]: PropertyDefinition[281,296] accessibility="private"
        key: Identifier[289,291] name="𐐈"
        typeAnnotation: TSTypeAnnotation[291,295]
          typeAnnotation: TSTypeReference[293,295]
            typeName: Identifier[293,295] name="𐐇"
      body[1]: PropertyDefinition[298,317] optional static
        key: Identifier[305,307] name="𐐉"
        typeAnnotation: TSTypeAnnotation[308,316]
          typeAnnotation: TSStringKeyword[310,316]
      body[2]: PropertyDefinition[319,344] readonly
        key: Identifier[328,335] name="ab"
        typeAnnotation: TSTypeAnnotation[335,343]
          typeAnnotation: TSNumberKeyword[337,343]
      body[3]: PropertyDefinition[346,365] static
        key: PrivateIdentifier[353,356] name="𐐊"
        typeAnnotation: TSTypeAnnotation[356,364]
          typeAnnotation: TSStringKeyword[358,364]
      body[4]: MethodDefinition[367,388] kind="get"
        key: Literal[371,372] value=1 raw="1"
        value: FunctionExpression[372,388]
          body: BlockStatement[375,388]
            body: ReturnStatement[377,386]
              argument: Literal[384,385] value=1 raw="1"
      body[5]: PropertyDefinition[390,409] declare
        key: Identifier[398,400] name="𐐋"
        typeAnnotation: TSTypeAnnotation[400,408]
          typeAnnotation: TSStringKeyword[402,408]
```

## tokenizes: tokens

```
;[0,1] ;[18,19] ;[34,35] ;[56,57] ;[78,79] ;[101,102] ;[122,123] ;[146,147] name[168,171] name[172,173] =[178,179] num[180,181] ;[181,182] const[183,188] name[189,190] =[191,192] ([193,194] )[194,195] =>[200,202] name[203,204] ;[210,211] ;[212,213] function[242,250] name[251,253] ([253,254] name[254,255] )[260,261] {[262,263] }[263,264] class[265,270] name[271,273] {[278,279] ;[281,282] name[289,291] ;[295,296] name[298,304] name[305,307] ;[316,317] ;[319,320] name[328,335]="ab" ;[343,344] name[346,352] privateId[353,356|354,356]="𐐊" ;[364,365] name[367,370] num[371,372] ([372,373] )[373,374] {[375,376] return[377,383] num[384,385] ;[385,386] }[387,388] ;[390,391] }[410,411] end=412
```

## parses: tree

```
Program[0,412] sourceType="module"
  body[0]: VariableDeclaration[168,182] kind="let"
    declarations: VariableDeclarator[172,181]
      id: Identifier[172,173] name="a"
      init: Literal[180,181] value=1 raw="1"
  body[1]: VariableDeclaration[183,211] kind="const"
    declarations: VariableDeclarator[189,204]
      id: Identifier[189,190] name="b"
      init: ArrowFunctionExpression[193,204] expression
        body: Identifier[203,204] name="a"
  body[2]: FunctionDeclaration[242,264]
    id: Identifier[251,253] name="𐐅"
    params: Identifier[254,255] name="x"
    body: BlockStatement[262,264]
  body[3]: ClassDeclaration[265,411]
    id: Identifier[271,273] name="𐐆"
    body: ClassBody[278,411]
      body[0]: PropertyDefinition[289,296]
        key: Identifier[289,291] name="𐐈"
      body[1]: PropertyDefinition[298,317] static
        key: Identifier[305,307] name="𐐉"
      body[2]: PropertyDefinition[328,344]
        key: Identifier[328,335] name="ab"
      body[3]: PropertyDefinition[346,365] static
        key: PrivateIdentifier[353,356] name="𐐊"
      body[4]: MethodDefinition[367,388] kind="get"
        key: Literal[371,372] value=1 raw="1"
        value: FunctionExpression[372,388]
          body: BlockStatement[375,388]
            body: ReturnStatement[377,386]
              argument: Literal[384,385] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let a = 1;
const b = () => a;
function 𐐅(x) {}
class 𐐆 {
  "𐐈";
  static "𐐉";
  ab;
  static #𐐊;
  get 1() {
    return 1;
  }
}
```

## prints {"mode":"minify"}: code

```
let a=1;const b=()=>a;function 𐐅(x){}class 𐐆{"𐐈";static"𐐉";ab;static#𐐊;get 1(){return 1}}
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
let a     = 1;
const b = ()     => a      ;
;                            
function 𐐅(x     ) {}
class 𐐆     {
	;       𐐈    ;
	static 𐐉         ;
	;        \u0061b        ;
	static #𐐊        ;
	get 1() { return 1; }
	;                  
}

```

## prints {"typescript":true,"mode":"beautify"}: code

```
type 𐐀 = number;
interface 𐐁 {}
type A = string;
type B = string;
type CD = string;
export type 𐐂 = 𐐀;
declare namespace 𐐃 {}
declare const 𐐄: 𐐀;
let a: 𐐀 = 1;
const b = (): 𐐀 => a as 𐐀;
function 𐐅(x: string): void;
function 𐐅(x: any) {}
class 𐐆<𐐇> {
  private "𐐈": 𐐇;
  static "𐐉"?: string;
  readonly ab: number;
  static #𐐊: string;
  get 1() {
    return 1;
  }
  declare "𐐋": string;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
type 𐐀=number;interface 𐐁{}type A=string;type B=string;type CD=string;export type 𐐂=𐐀;declare namespace 𐐃{}declare const 𐐄:𐐀;let a:𐐀=1;const b=():𐐀=>a as 𐐀;function 𐐅(x:string):void;function 𐐅(x:any){}class 𐐆<𐐇>{private"𐐈":𐐇;static"𐐉"?:string;readonly ab:number;static#𐐊:string;get 1(){return 1}declare"𐐋":string}
```

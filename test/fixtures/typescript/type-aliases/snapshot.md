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
;                           
;                                            
let after = 1;

```

## tokenizes: tokens

```
;[0,1] ;[20,21] ;[59,60] ;[122,123] ;[180,181] ;[223,224] ;[304,305] ;[333,334] ;[381,382] ;[418,419] ;[458,459] ;[493,494] ;[582,583] ;[634,635] ;[720,721] ;[774,775] ;[859,860] ;[892,893] ;[921,922] name[967,970] name[971,976] =[977,978] num[979,980] ;[980,981] end=982
```

## parses: tree

```
Program[0,982] sourceType="module"
  body: VariableDeclaration[967,981] kind="let"
    declarations: VariableDeclarator[971,980]
      id: Identifier[971,976] name="after"
      init: Literal[979,980] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let after = 1;
```

## prints {"mode":"minify"}: code

```
let after=1;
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
;                           
;                                            
let after = 1;

```

## writes TypeScript's nodes: tree

```
Program[0,982] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,19]
    id: Identifier[5,9] name="Name"
    typeAnnotation: TSStringKeyword[12,18]
  body[1]: TSTypeAliasDeclaration[20,58]
    id: Identifier[25,29] name="Pair"
    typeParameters: TSTypeParameterDeclaration[29,32]
      params: TSTypeParameter[30,31]
        name: Identifier[30,31] name="T"
    typeAnnotation: TSTupleType[35,57]
      elementTypes[0]: TSNamedTupleMember[36,44]
        label: Identifier[36,41] name="first"
        elementType: TSTypeReference[43,44]
          typeName: Identifier[43,44] name="T"
      elementTypes[1]: TSNamedTupleMember[46,56] optional
        label: Identifier[46,52] name="second"
        elementType: TSTypeReference[55,56]
          typeName: Identifier[55,56] name="T"
  body[2]: TSTypeAliasDeclaration[59,121]
    id: Identifier[64,72] name="Callback"
    typeAnnotation: TSFunctionType[75,120]
      params[0]: Identifier[76,95] name="error"
        typeAnnotation: TSTypeAnnotation[81,95]
          typeAnnotation: TSUnionType[83,95]
            types[0]: TSTypeReference[83,88]
              typeName: Identifier[83,88] name="Error"
            types[1]: TSNullKeyword[91,95]
      params[1]: Identifier[97,111] name="value" optional
        typeAnnotation: TSTypeAnnotation[103,111]
          typeAnnotation: TSNumberKeyword[105,111]
      returnType: TSTypeAnnotation[113,120]
        typeAnnotation: TSVoidKeyword[116,120]
  body[3]: TSTypeAliasDeclaration[122,179]
    id: Identifier[127,138] name="Constructor"
    typeParameters: TSTypeParameterDeclaration[138,150]
      params: TSTypeParameter[139,149]
        name: Identifier[139,140] name="T"
        default: TSObjectKeyword[143,149]
    typeAnnotation: TSConstructorType[153,178]
      params: RestElement[158,172]
        argument: Identifier[161,165] name="args"
        typeAnnotation: TSTypeAnnotation[165,172]
          typeAnnotation: TSArrayType[167,172]
            elementType: TSAnyKeyword[167,170]
      returnType: TSTypeAnnotation[174,178]
        typeAnnotation: TSTypeReference[177,178]
          typeName: Identifier[177,178] name="T"
  body[4]: TSTypeAliasDeclaration[180,222]
    id: Identifier[185,193] name="Abstract"
    typeAnnotation: TSConstructorType[196,221] abstract
      returnType: TSTypeAnnotation[212,221]
        typeAnnotation: TSObjectKeyword[215,221]
  body[5]: TSTypeAliasDeclaration[223,303]
    id: Identifier[228,233] name="Union"
    typeAnnotation: TSUnionType[236,302]
      types[0]: TSLiteralType[238,241]
        literal: Literal[238,241] value="a" raw="\"a\""
      types[1]: TSLiteralType[244,247]
        literal: Literal[244,247] value="b" raw="\"b\""
      types[2]: TSLiteralType[250,251]
        literal: Literal[250,251] value=1 raw="1"
      types[3]: TSLiteralType[254,256]
        literal: UnaryExpression[254,256] prefix operator="-"
          argument: Literal[255,256] value=1 raw="1"
      types[4]: TSLiteralType[259,261]
        literal: Literal[259,261] value=1n raw="1n"
      types[5]: TSLiteralType[264,268]
        literal: Literal[264,268] value=true raw="true"
      types[6]: TSNullKeyword[271,275]
      types[7]: TSUndefinedKeyword[278,287]
      types[8]: TSVoidKeyword[290,294]
      types[9]: TSNeverKeyword[297,302]
  body[6]: TSTypeAliasDeclaration[304,332]
    id: Identifier[309,321] name="Intersection"
    typeAnnotation: TSIntersectionType[324,331]
      types[0]: TSTypeReference[326,327]
        typeName: Identifier[326,327] name="A"
      types[1]: TSTypeReference[330,331]
        typeName: Identifier[330,331] name="B"
  body[7]: TSTypeAliasDeclaration[333,380]
    id: Identifier[338,346] name="Template"
    typeAnnotation: TSTemplateLiteralType[349,379]
      quasis[0]: TemplateElement[350,357] value={"raw":"prefix-","cooked":"prefix-"}
      quasis[1]: TemplateElement[366,367] value={"raw":"-","cooked":"-"}
      quasis[2]: TemplateElement[376,378] value={"raw":"px","cooked":"px"} tail
      types[0]: TSStringKeyword[359,365]
      types[1]: TSNumberKeyword[369,375]
  body[8]: TSTypeAliasDeclaration[381,417]
    id: Identifier[386,393] name="Indexed"
    typeAnnotation: TSIndexedAccessType[396,416]
      objectType: TSIndexedAccessType[396,408]
        objectType: TSTypeReference[396,401]
          typeName: Identifier[396,401] name="Thing"
        indexType: TSLiteralType[402,407]
          literal: Literal[402,407] value="key" raw="\"key\""
      indexType: TSNumberKeyword[409,415]
  body[9]: TSTypeAliasDeclaration[418,457]
    id: Identifier[423,428] name="Query"
    typeAnnotation: TSTypeQuery[431,456]
      exprName: TSImportType[438,456]
        source: Literal[445,455] value="./module" raw="\"./module\""
  body[10]: TSTypeAliasDeclaration[458,492]
    id: Identifier[463,469] name="TypeOf"
    typeAnnotation: TSTypeQuery[472,491]
      exprName: TSQualifiedName[479,491]
        left: Identifier[479,484] name="value"
        right: Identifier[485,491] name="member"
  body[11]: TSTypeAliasDeclaration[493,581]
    id: Identifier[498,509] name="Conditional"
    typeParameters: TSTypeParameterDeclaration[509,512]
      params: TSTypeParameter[510,511]
        name: Identifier[510,511] name="T"
    typeAnnotation: TSConditionalType[515,580]
      checkType: TSTypeReference[515,516]
        typeName: Identifier[515,516] name="T"
      extendsType: TSStringKeyword[525,531]
      trueType: TSLiteralType[534,542]
        literal: Literal[534,542] value="string" raw="\"string\""
      falseType: TSConditionalType[545,580]
        checkType: TSTypeReference[545,546]
          typeName: Identifier[545,546] name="T"
        extendsType: TSNumberKeyword[555,561]
        trueType: TSLiteralType[564,572]
          literal: Literal[564,572] value="number" raw="\"number\""
        falseType: TSNeverKeyword[575,580]
  body[12]: TSTypeAliasDeclaration[582,633]
    id: Identifier[587,592] name="Infer"
    typeParameters: TSTypeParameterDeclaration[592,595]
      params: TSTypeParameter[593,594]
        name: Identifier[593,594] name="T"
    typeAnnotation: TSConditionalType[598,632]
      checkType: TSTypeReference[598,599]
        typeName: Identifier[598,599] name="T"
      extendsType: TSTypeReference[608,624]
        typeName: Identifier[608,615] name="Promise"
        typeArguments: TSTypeParameterInstantiation[615,624]
          params: TSInferType[616,623]
            typeParameter: TSTypeParameter[622,623]
              name: Identifier[622,623] name="U"
      trueType: TSTypeReference[627,628]
        typeName: Identifier[627,628] name="U"
      falseType: TSTypeReference[631,632]
        typeName: Identifier[631,632] name="T"
  body[13]: TSTypeAliasDeclaration[634,719]
    id: Identifier[639,654] name="InferConstraint"
    typeParameters: TSTypeParameterDeclaration[654,657]
      params: TSTypeParameter[655,656]
        name: Identifier[655,656] name="T"
    typeAnnotation: TSConditionalType[660,718]
      checkType: TSTypeReference[660,661]
        typeName: Identifier[660,661] name="T"
      extendsType: TSTupleType[670,706]
        elementTypes[0]: TSInferType[671,693]
          typeParameter: TSTypeParameter[677,693]
            name: Identifier[677,678] name="H"
            constraint: TSStringKeyword[687,693]
        elementTypes[1]: TSRestType[695,705]
          typeAnnotation: TSInferType[698,705]
            typeParameter: TSTypeParameter[704,705]
              name: Identifier[704,705] name="R"
      trueType: TSTypeReference[709,710]
        typeName: Identifier[709,710] name="H"
      falseType: TSNeverKeyword[713,718]
  body[14]: TSTypeAliasDeclaration[720,773]
    id: Identifier[725,731] name="Mapped"
    typeParameters: TSTypeParameterDeclaration[731,734]
      params: TSTypeParameter[732,733]
        name: Identifier[732,733] name="T"
    typeAnnotation: TSMappedType[737,772] readonly=true optional="+"
      key: Identifier[749,750] name="K"
      constraint: TSTypeOperator[754,761] operator="keyof"
        typeAnnotation: TSTypeReference[760,761]
          typeName: Identifier[760,761] name="T"
      typeAnnotation: TSIndexedAccessType[766,770]
        objectType: TSTypeReference[766,767]
          typeName: Identifier[766,767] name="T"
        indexType: TSTypeReference[768,769]
          typeName: Identifier[768,769] name="K"
  body[15]: TSTypeAliasDeclaration[774,858]
    id: Identifier[779,787] name="Remapped"
    typeParameters: TSTypeParameterDeclaration[787,790]
      params: TSTypeParameter[788,789]
        name: Identifier[788,789] name="T"
    typeAnnotation: TSMappedType[793,857] readonly="-" optional="-"
      key: Identifier[806,807] name="K"
      constraint: TSTypeOperator[811,818] operator="keyof"
        typeAnnotation: TSTypeReference[817,818]
          typeName: Identifier[817,818] name="T"
      nameType: TSTemplateLiteralType[822,840]
        quasis[0]: TemplateElement[823,826] value={"raw":"get","cooked":"get"}
        quasis[1]: TemplateElement[839,839] value={"raw":"","cooked":""} tail
        types: TSIntersectionType[828,838]
          types[0]: TSTypeReference[828,829]
            typeName: Identifier[828,829] name="K"
          types[1]: TSStringKeyword[832,838]
      typeAnnotation: TSFunctionType[845,855]
        returnType: TSTypeAnnotation[848,855]
          typeAnnotation: TSIndexedAccessType[851,855]
            objectType: TSTypeReference[851,852]
              typeName: Identifier[851,852] name="T"
            indexType: TSTypeReference[853,854]
              typeName: Identifier[853,854] name="K"
  body[16]: TSTypeAliasDeclaration[859,891]
    id: Identifier[864,868] name="Keys"
    typeAnnotation: TSTypeOperator[871,890] operator="keyof"
      typeAnnotation: TSTypeQuery[877,890]
        exprName: Identifier[884,890] name="object"
  body[17]: TSTypeAliasDeclaration[892,920]
    id: Identifier[897,903] name="Unique"
    typeAnnotation: TSTypeOperator[906,919] operator="unique"
      typeAnnotation: TSSymbolKeyword[913,919]
  body[18]: TSTypeAliasDeclaration[921,966]
    id: Identifier[926,931] name="Tuple"
    typeAnnotation: TSTupleType[934,965]
      elementTypes[0]: TSStringKeyword[935,941]
      elementTypes[1]: TSRestType[943,954]
        typeAnnotation: TSArrayType[946,954]
          elementType: TSNumberKeyword[946,952]
      elementTypes[2]: TSOptionalType[956,964]
        typeAnnotation: TSBooleanKeyword[956,963]
  body[19]: VariableDeclaration[967,981] kind="let"
    declarations: VariableDeclarator[971,980]
      id: Identifier[971,976] name="after"
      init: Literal[979,980] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
type Name = string;
type Pair<T> = [first: T, second?: T];
type Callback = (error: Error | null, value?: number) => void;
type Constructor<T = object> = new (...args: any[]) => T;
type Abstract = abstract new () => object;
type Union = "a" | "b" | 1 | -1 | 1n | true | null | undefined | void | never;
type Intersection = A & B;
type Template = `prefix-${string}-${number}px`;
type Indexed = Thing["key"][number];
type Query = typeof import("./module");
type TypeOf = typeof value.member;
type Conditional<T> = T extends string
  ? "string"
  : T extends number
    ? "number"
    : never;
type Infer<T> = T extends Promise<infer U> ? U : T;
type InferConstraint<T> = T extends [infer H extends string, ...infer R]
  ? H
  : never;
type Mapped<T> = { readonly [K in keyof T]+?: T[K] };
type Remapped<T> = {
  -readonly [K in keyof T as `get${K & string}`]-?: () => T[K];
};
type Keys = keyof typeof object;
type Unique = unique symbol;
type Tuple = [string, ...number[], boolean?];
let after = 1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
type Name=string;type Pair<T>=[first:T,second?:T];type Callback=(error:Error|null,value?:number)=>void;type Constructor<T=object>=new(...args:any[])=>T;type Abstract=abstract new()=>object;type Union="a"|"b"|1|-1|1n|true|null|undefined|void|never;type Intersection=A&B;type Template=`prefix-${string}-${number}px`;type Indexed=Thing["key"][number];type Query=typeof import("./module");type TypeOf=typeof value.member;type Conditional<T>=T extends string?"string":T extends number?"number":never;type Infer<T>=T extends Promise<infer U>?U:T;type InferConstraint<T>=T extends[infer H extends string,...infer R]?H:never;type Mapped<T>={readonly[K in keyof T]+?:T[K]};type Remapped<T>={-readonly[K in keyof T as`get${K&string}`]-?:()=>T[K]};type Keys=keyof typeof object;type Unique=unique symbol;type Tuple=[string,...number[],boolean?];let after=1;
```

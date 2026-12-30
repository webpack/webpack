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
 
      
 
const after = 1;

```

## writes TypeScript's nodes: tree

```
Program[0,534] sourceType="module"
  body[0]: ClassDeclaration[0,39] declare
    id: Identifier[14,15] name="A"
    superClass: CallExpression[24,36]
      callee: MemberExpression[24,32]
        object: Identifier[24,25] name="B"
        property: Identifier[26,32] name="extend"
      arguments: ObjectExpression[33,35]
    body: ClassBody[37,39]
  body[1]: ClassDeclaration[40,119] declare
    id: Identifier[54,55] name="C"
    typeParameters: TSTypeParameterDeclaration[55,69]
      params: TSTypeParameter[56,68]
        name: Identifier[56,57] name="T"
        constraint: TSTypeLiteral[66,68]
    superClass: CallExpression[78,108]
      callee: CallExpression[78,104]
        callee: Identifier[78,81] name="mix"
        typeArguments: TSTypeParameterInstantiation[81,84]
          params: TSTypeReference[82,83]
            typeName: Identifier[82,83] name="T"
        arguments: ObjectExpression[85,103]
          properties[0]: Property[87,93] kind="init"
            key: Identifier[87,88] name="a"
            value: Literal[90,93] raw="/}/"
          properties[1]: Property[95,101] kind="init"
            key: Identifier[95,96] name="b"
            value: Literal[98,101] value="{" raw="\"{\""
      arguments: ObjectExpression[105,107]
    body: ClassBody[109,119]
      body: PropertyDefinition[112,117]
        key: Identifier[112,113] name="c"
        typeAnnotation: TSTypeAnnotation[113,116]
          typeAnnotation: TSTypeReference[115,116]
            typeName: Identifier[115,116] name="T"
  body[2]: ClassDeclaration[120,200] declare abstract
    id: Identifier[143,144] name="D"
    superClass: ClassExpression[154,162]
      body: ClassBody[160,162]
    implements: TSClassImplements[175,180]
      expression: Identifier[175,176] name="E"
      typeArguments: TSTypeParameterInstantiation[176,180]
        params: TSTypeLiteral[177,179]
    body: ClassBody[181,200]
      body: TSAbstractPropertyDefinition[184,198]
        key: Identifier[193,194] name="d"
        typeAnnotation: TSTypeAnnotation[194,197]
          typeAnnotation: TSLiteralType[196,197]
            literal: Literal[196,197] value=1 raw="1"
  body[3]: ExportNamedDeclaration[201,257] exportKind="type"
    declaration: ClassDeclaration[208,257] declare
      id: Identifier[222,223] name="F"
      superClass: MemberExpression[232,250] computed
        object: Identifier[232,238] name="mixins"
        property: MemberExpression[239,249]
          object: ObjectExpression[239,247]
            properties: Property[241,245] kind="init"
              key: Identifier[241,242] name="a"
              value: Literal[244,245] value=1 raw="1"
          property: Identifier[248,249] name="a"
      superTypeArguments: TSTypeParameterInstantiation[250,254]
        params: TSTypeLiteral[251,253]
      body: ClassBody[255,257]
  body[4]: ClassDeclaration[258,303] declare
    id: Identifier[272,273] name="G"
    superClass: NewExpression[282,300]
      callee: MemberExpression[286,296]
        object: Identifier[286,292] name="mixins"
        property: Identifier[293,296] name="new"
      arguments: ObjectExpression[297,299]
    body: ClassBody[301,303]
  body[5]: ClassDeclaration[304,344] declare
    id: Identifier[318,319] name="H"
    superClass: ClassExpression[328,341]
      id: Identifier[334,338] name="Base"
      body: ClassBody[339,341]
    body: ClassBody[342,344]
  body[6]: ClassDeclaration[345,394] declare
    id: Identifier[359,360] name="I"
    superClass: TaggedTemplateExpression[369,391]
      tag: Identifier[369,372] name="mix"
      quasi: TemplateLiteral[372,391]
        quasis[0]: TemplateElement[373,374] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[389,390] value={"raw":"b","cooked":"b"} tail
        expressions: MemberExpression[376,388]
          object: ObjectExpression[376,386]
            properties: Property[378,384] kind="init"
              key: Identifier[378,379] name="a"
              value: Literal[381,384] value="}" raw="\"}\""
          property: Identifier[387,388] name="a"
    body: ClassBody[392,394]
  body[7]: ClassDeclaration[395,424] declare
    id: Identifier[409,410] name="J"
    superClass: ObjectExpression[419,421]
    body: ClassBody[422,424]
  body[8]: ClassDeclaration[425,489] declare
    id: Identifier[439,440] name="K"
    superClass: ChainExpression[449,459]
      expression: TSNonNullExpression[449,459]
        expression: MemberExpression[449,458] optional
          object: Identifier[449,455] name="mixins"
          property: Identifier[457,458] name="K"
    implements[0]: TSClassImplements[471,476]
      expression: Identifier[471,472] name="E"
      typeArguments: TSTypeParameterInstantiation[472,476]
        params: TSTypeLiteral[473,475]
    implements[1]: TSClassImplements[478,486]
      expression: MemberExpression[478,486]
        object: Identifier[478,484] name="mixins"
        property: Identifier[485,486] name="L"
    body: ClassBody[487,489]
  body[9]: ClassDeclaration[490,516] declare
    id: Identifier[504,505] name="L"
    body: ClassBody[506,516]
      body: PropertyDefinition[509,514]
        key: Identifier[509,510] name="l"
        typeAnnotation: TSTypeAnnotation[510,513]
          typeAnnotation: TSLiteralType[512,513]
            literal: Literal[512,513] value=1 raw="1"
  body[10]: VariableDeclaration[517,533] kind="const"
    declarations: VariableDeclarator[523,532]
      id: Identifier[523,528] name="after"
      init: Literal[531,532] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
declare class A extends B.extend({}) {}
declare class C<T extends {}> extends mix<T>({ a: /}/, b: "{" })({}) {
  c: T;
}
declare abstract class D extends class {} implements E<{}> {
  abstract d: 1;
}
export declare class F extends mixins[{ a: 1 }.a]<{}> {}
declare class G extends (new mixins.new({})) {}
declare class H extends class Base {} {}
declare class I extends (mix`a${{ a: "}" }.a}b`) {}
declare class J extends ({}) {}
declare class K extends (mixins?.K!) implements E<{}>, mixins.L {}
declare class L {
  l: 1;
}
const after = 1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
declare class A extends B.extend({}){}declare class C<T extends{}>extends mix<T>({a:/}/,b:"{"})({}){c:T}declare abstract class D extends class{}implements E<{}>{abstract d:1}export declare class F extends mixins[{a:1}.a]<{}>{}declare class G extends(new mixins.new({})){}declare class H extends class Base{}{}declare class I extends(mix`a${{a:"}"}.a}b`){}declare class J extends({}){}declare class K extends(mixins?.K!)implements E<{}>,mixins.L{}declare class L{l:1}const after=1;
```

## tokenizes: tokens

```
;[0,1] ;[40,41] ;[120,121] ;[201,202] ;[258,259] ;[304,305] ;[345,346] ;[395,396] ;[425,426] ;[490,491] const[517,522] name[523,528] =[529,530] num[531,532] ;[532,533] end=534
```

## parses: tree

```
Program[0,534] sourceType="module"
  body: VariableDeclaration[517,533] kind="const"
    declarations: VariableDeclarator[523,532]
      id: Identifier[523,528] name="after"
      init: Literal[531,532] value=1 raw="1"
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
;                                                               
;              
 
      
 
const after = 1;

```

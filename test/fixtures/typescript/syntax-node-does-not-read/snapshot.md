## blanks: errors

```
error[97,103]:invalid-modifiers-order
```

## writes TypeScript's nodes: tree

```
Program[0,563] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,27]
    id: Identifier[5,6] name="A"
    typeAnnotation: TSTypeLiteral[9,26]
      members[0]: TSPropertySignature[11,17]
        key: Literal[11,13] value=1n raw="1n"
        typeAnnotation: TSTypeAnnotation[13,16]
          typeAnnotation: TSTypeReference[15,16]
            typeName: Identifier[15,16] name="a"
      members[1]: TSPropertySignature[18,24]
        key: Literal[18,21] value=1 raw="0x1"
        typeAnnotation: TSTypeAnnotation[21,24]
          typeAnnotation: TSTypeReference[23,24]
            typeName: Identifier[23,24] name="b"
  body[1]: VariableDeclaration[28,53] kind="const"
    declarations: VariableDeclarator[34,52]
      id: Identifier[34,35] name="f"
      init: ArrowFunctionExpression[38,52] expression
        params: ArrayPattern[39,46] optional
          elements: Identifier[40,41] name="a"
          typeAnnotation: TSTypeAnnotation[43,46]
            typeAnnotation: TSTypeReference[45,46]
              typeName: Identifier[45,46] name="B"
        body: Identifier[51,52] name="c"
  body[2]: ExpressionStatement[54,62]
    expression: BinaryExpression[54,61] operator=">"
      left: BinaryExpression[54,57] operator="<"
        left: Identifier[54,55] name="a"
        right: Identifier[56,57] name="b"
      right: ObjectExpression[59,61]
  body[3]: ClassDeclaration[63,108]
    id: Identifier[69,70] name="A"
    body: ClassBody[71,108]
      body[0]: PropertyDefinition[73,89] static accessibility="public"
        key: Identifier[87,88] name="a"
      body[1]: PropertyDefinition[90,106] static accessibility="public"
        key: Identifier[104,105] name="b"
  body[4]: ClassDeclaration[109,214]
    id: Identifier[115,116] name="A"
    body: ClassBody[117,214]
      body[0]: PropertyDefinition[119,141] readonly declare
        key: Identifier[136,137] name="a"
        typeAnnotation: TSTypeAnnotation[137,140]
          typeAnnotation: TSTypeReference[139,140]
            typeName: Identifier[139,140] name="b"
      body[1]: PropertyDefinition[142,159] declare accessibility="public"
        key: Identifier[157,158] name="c"
      body[2]: PropertyDefinition[160,177] declare accessibility="public"
        key: Identifier[175,176] name="d"
      body[3]: PropertyDefinition[178,195] static declare
        key: Identifier[193,194] name="e"
      body[4]: PropertyDefinition[196,212] static declare
        key: Identifier[211,212] name="f"
  body[5]: ClassDeclaration[215,296]
    id: Identifier[221,222] name="A"
    body: ClassBody[223,296]
      body[0]: PropertyDefinition[225,236] override
        key: Identifier[234,235] name="a"
      body[1]: PropertyDefinition[237,255] override accessibility="public"
        key: Identifier[253,254] name="b"
      body[2]: PropertyDefinition[256,276] override readonly
        key: Identifier[274,275] name="c"
      body[3]: PropertyDefinition[277,294] static override
        key: Identifier[293,294] name="d"
  body[6]: ClassDeclaration[297,359] abstract
    id: Identifier[312,313] name="A"
    body: ClassBody[314,359]
      body[0]: TSAbstractMethodDefinition[316,341] override kind="method"
        key: Identifier[334,335] name="a"
        value: TSEmptyBodyFunctionExpression[335,341]
          returnType: TSTypeAnnotation[337,340]
            typeAnnotation: TSTypeReference[339,340]
              typeName: Identifier[339,340] name="b"
      body[1]: TSAbstractPropertyDefinition[342,357]
        key: Identifier[351,356] name="async"
  body[7]: ClassDeclaration[360,416]
    id: Identifier[366,367] name="A"
    body: ClassBody[368,416]
      body[0]: MethodDefinition[370,385] override kind="method"
        key: Identifier[379,380] name="a"
        value: FunctionExpression[380,385]
          body: BlockStatement[383,385]
      body[1]: MethodDefinition[386,414] override kind="method" accessibility="public"
        key: Identifier[408,409] name="b"
        value: FunctionExpression[409,414] async
          body: BlockStatement[412,414]
  body[8]: ClassDeclaration[417,487]
    id: Identifier[423,424] name="A"
    body: ClassBody[425,487]
      body[0]: MethodDefinition[427,455] kind="get" accessibility="private"
        key: Identifier[439,440] name="a"
        value: FunctionExpression[440,455]
          body: BlockStatement[443,455]
            body: ReturnStatement[445,453]
              argument: Literal[452,453] value=1 raw="1"
      body[1]: MethodDefinition[456,485] override kind="get"
        key: Identifier[469,470] name="b"
        value: FunctionExpression[470,485]
          body: BlockStatement[473,485]
            body: ReturnStatement[475,483]
              argument: Literal[482,483] value=1 raw="1"
  body[9]: ClassDeclaration[488,528]
    id: Identifier[494,495] name="A"
    body: ClassBody[496,528]
      body: PropertyDefinition[498,526] static readonly declare
        key: Identifier[522,523] name="a"
        typeAnnotation: TSTypeAnnotation[523,526]
          typeAnnotation: TSTypeReference[525,526]
            typeName: Identifier[525,526] name="b"
  body[10]: ExpressionStatement[529,539]
    expression: BinaryExpression[529,538] operator="in"
      left: Identifier[529,533] name="type"
      right: Identifier[537,538] name="a"
  body[11]: ClassDeclaration[540,562]
    id: Identifier[546,547] name="A"
    body: ClassBody[548,562]
      body[0]: PropertyDefinition[550,558]
        key: Identifier[550,558] name="abstract"
      body[1]: PropertyDefinition[559,560]
        key: Identifier[559,560] name="a"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
type A = { 1: a; 1: b };
const f = ([a]?: B) => c;
(a < b) > {};
class A {
  public static a;
  public static b;
}
class A {
  declare readonly a: b;
  declare public c;
  declare public d;
  declare static e;
  declare static f;
}
class A {
  override a;
  public override b;
  override readonly c;
  static override d;
}
abstract class A {
  abstract override a(): b;
  abstract async;
}
class A {
  override a() {}
  public override async b() {}
}
class A {
  private get a() {
    return 1;
  }
  override get b() {
    return 1;
  }
}
class A {
  declare static readonly a: b;
}
type in a;
class A {
  abstract;
  a;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
type A={1:a;1:b};const f=([a]?:B)=>c;(a<b)>{};class A{public static a;public static b}class A{declare readonly a:b;declare public c;declare public d;declare static e;declare static f}class A{override a;public override b;override readonly c;static override d}abstract class A{abstract override a():b;abstract async}class A{override a(){}public override async b(){}}class A{private get a(){return 1}override get b(){return 1}}class A{declare static readonly a:b}type in a;class A{abstract;a}
```

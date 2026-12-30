## blanks: errors

```
error[0,4]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,796] sourceType="module"
  body[0]: TSEnumDeclaration[0,64]
    id: Identifier[5,14] name="Direction"
    body: TSEnumBody[15,64]
      members[0]: TSEnumMember[17,19]
        id: Identifier[17,19] name="Up"
      members[1]: TSEnumMember[21,29]
        id: Identifier[21,25] name="Down"
        initializer: Literal[28,29] value=2 raw="2"
      members[2]: TSEnumMember[31,42]
        id: Literal[31,42] value="left-hand" raw="\"left-hand\""
      members[3]: TSEnumMember[44,61]
        id: Identifier[44,49] name="Right"
        initializer: BinaryExpression[52,61] operator="|"
          left: Identifier[52,54] name="Up"
          right: Identifier[57,61] name="Down"
  body[1]: TSEnumDeclaration[65,107] const
    id: Identifier[76,81] name="Flags"
    body: TSEnumBody[82,107]
      members[0]: TSEnumMember[84,92]
        id: Identifier[84,88] name="None"
        initializer: Literal[91,92] value=0 raw="0"
      members[1]: TSEnumMember[94,105]
        id: Identifier[94,97] name="All"
        initializer: UnaryExpression[100,105] prefix operator="~"
          argument: Identifier[101,105] name="None"
  body[2]: TSEnumDeclaration[108,134] declare
    id: Identifier[121,128] name="Ambient"
    body: TSEnumBody[129,134]
      members: TSEnumMember[131,132]
        id: Identifier[131,132] name="A"
  body[3]: TSEnumDeclaration[135,176] declare const
    id: Identifier[154,166] name="AmbientConst"
    body: TSEnumBody[167,176]
      members: TSEnumMember[169,174]
        id: Identifier[169,170] name="A"
        initializer: Literal[173,174] value=1 raw="1"
  body[4]: ExportNamedDeclaration[177,200] exportKind="value"
    declaration: TSEnumDeclaration[184,200]
      id: Identifier[189,197] name="Exported"
      body: TSEnumBody[198,200]
  body[5]: TSModuleDeclaration[201,414] kind="namespace"
    id: TSQualifiedName[211,222]
      left: Identifier[211,216] name="Outer"
      right: Identifier[217,222] name="Inner"
    body: TSModuleBlock[223,414]
      body[0]: ExportNamedDeclaration[226,249] exportKind="value"
        declaration: VariableDeclaration[233,249] kind="const"
          declarations: VariableDeclarator[239,248]
            id: Identifier[239,244] name="value"
            init: Literal[247,248] value=1 raw="1"
      body[1]: VariableDeclaration[251,276] kind="const"
        declarations: VariableDeclarator[257,275]
          id: Identifier[257,271] name="hidden"
            typeAnnotation: TSTypeAnnotation[263,271]
              typeAnnotation: TSNumberKeyword[265,271]
          init: Literal[274,275] value=2 raw="2"
      body[2]: TSImportEqualsDeclaration[278,305] importKind="value"
        id: Identifier[285,290] name="alias"
        moduleReference: TSQualifiedName[293,304]
          left: Identifier[293,298] name="Outer"
          right: Identifier[299,304] name="Other"
      body[3]: ExportNamedDeclaration[307,341] exportKind="value"
        declaration: TSImportEqualsDeclaration[314,341] importKind="value"
          id: Identifier[321,326] name="shown"
          moduleReference: TSQualifiedName[329,340]
            left: Identifier[329,334] name="Outer"
            right: Identifier[335,340] name="Other"
      body[4]: ExportNamedDeclaration[343,361] exportKind="value"
        specifiers: ExportSpecifier[352,358] exportKind="value"
          local: Identifier[352,358] name="hidden"
          exported: Identifier[352,358] name="hidden"
      body[5]: TSModuleDeclaration[363,382] kind="namespace"
        id: Identifier[373,379] name="Nested"
        body: TSModuleBlock[380,382]
      body[6]: ExportNamedDeclaration[384,412] exportKind="value"
        declaration: FunctionDeclaration[391,412]
          id: Identifier[400,401] name="f"
          returnType: TSTypeAnnotation[403,409]
            typeAnnotation: TSVoidKeyword[405,409]
          body: BlockStatement[410,412]
  body[6]: TSModuleDeclaration[415,559] declare kind="namespace"
    id: Identifier[433,438] name="Types"
    body: TSModuleBlock[439,559]
      body[0]: VariableDeclaration[442,469] kind="const"
        declarations[0]: VariableDeclarator[448,457]
          id: Identifier[448,457] name="a"
            typeAnnotation: TSTypeAnnotation[449,457]
              typeAnnotation: TSStringKeyword[451,457]
        declarations[1]: VariableDeclarator[459,468]
          id: Identifier[459,468] name="b"
            typeAnnotation: TSTypeAnnotation[460,468]
              typeAnnotation: TSNumberKeyword[462,468]
      body[1]: VariableDeclaration[471,477] kind="let"
        declarations: VariableDeclarator[475,476]
          id: Identifier[475,476] name="c"
      body[2]: TSDeclareFunction[479,515]
        id: Identifier[488,489] name="f"
        params: RestElement[490,507]
          argument: Identifier[493,497] name="rest"
          typeAnnotation: TSTypeAnnotation[497,507]
            typeAnnotation: TSArrayType[499,507]
              elementType: TSStringKeyword[499,505]
        returnType: TSTypeAnnotation[508,514]
          typeAnnotation: TSVoidKeyword[510,514]
      body[3]: ClassDeclaration[517,538]
        id: Identifier[523,524] name="C"
        body: ClassBody[525,538]
          body: MethodDefinition[527,536] kind="method"
            key: Identifier[527,528] name="m"
            value: TSEmptyBodyFunctionExpression[528,536]
              returnType: TSTypeAnnotation[530,536]
                typeAnnotation: TSVoidKeyword[532,536]
      body[4]: ExportDefaultDeclaration[540,557] exportKind="value"
        declaration: Identifier[555,556] name="a"
  body[7]: TSModuleDeclaration[560,684] declare kind="module"
    id: Literal[575,580] value="pkg" raw="\"pkg\""
    body: TSModuleBlock[581,684]
      body[0]: ImportDeclaration[584,610] importKind="value"
        specifiers: ImportDefaultSpecifier[591,596]
          local: Identifier[591,596] name="other"
        source: Literal[602,609] value="other" raw="\"other\""
      body[1]: ExportAllDeclaration[612,634] exportKind="value"
        source: Literal[626,633] value="other" raw="\"other\""
      body[2]: TSExportAssignment[636,651]
        expression: Identifier[645,650] name="other"
      body[3]: TSModuleDeclaration[653,682] global kind="global"
        id: Identifier[653,659] name="global"
        body: TSModuleBlock[660,682]
          body: VariableDeclaration[662,680] kind="var"
            declarations: VariableDeclarator[666,680]
              id: Identifier[666,680] name="shared"
                typeAnnotation: TSTypeAnnotation[672,680]
                  typeAnnotation: TSStringKeyword[674,680]
  body[8]: TSModuleDeclaration[685,707] declare kind="module"
    id: Literal[700,706] value="bare" raw="\"bare\""
  body[9]: TSModuleDeclaration[708,762] declare global kind="global"
    id: Identifier[716,722] name="global"
    body: TSModuleBlock[723,762]
      body: TSInterfaceDeclaration[726,760]
        id: Identifier[736,742] name="Window"
        body: TSInterfaceBody[743,760]
          body: TSPropertySignature[745,758]
            key: Identifier[745,750] name="extra"
            typeAnnotation: TSTypeAnnotation[750,758]
              typeAnnotation: TSStringKeyword[752,758]
  body[10]: TSModuleDeclaration[763,779] kind="module"
    id: Identifier[770,776] name="Legacy"
    body: TSModuleBlock[777,779]
  body[11]: ExpressionStatement[780,795]
    expression: CallExpression[780,794]
      callee: MemberExpression[780,789]
        object: Literal[780,784] raw="/re/"
        property: Identifier[785,789] name="test"
      arguments: Literal[790,793] value="a" raw="\"a\""
```

## prints {"typescript":true,"mode":"beautify"}: code

```
enum Direction {
  Up,
  Down = 2,
  "left-hand",
  Right = Up | Down,
}
const enum Flags {
  None = 0,
  All = ~None,
}
declare enum Ambient {
  A,
}
declare const enum AmbientConst {
  A = 1,
}
export enum Exported {}
namespace Outer.Inner {
  export const value = 1;
  const hidden: number = 2;
  import alias = Outer.Other;
  export import shown = Outer.Other;
  export { hidden };
  namespace Nested {}
  export function f(): void {}
}
declare namespace Types {
  const a: string, b: number;
  let c;
  function f(...rest: string[]): void;
  class C {
    m(): void;
  }
  export default a;
}
declare module "pkg" {
  import other from "other";
  export * from "other";
  export = other;
  global {
    var shared: string;
  }
}
declare module "bare";
declare global {
  interface Window {
    extra: string;
  }
}
module Legacy {}
/re/.test("a");
```

## prints {"typescript":true,"mode":"minify"}: code

```
enum Direction{Up,Down=2,"left-hand",Right=Up|Down}const enum Flags{None=0,All=~None}declare enum Ambient{A}declare const enum AmbientConst{A=1}export enum Exported{}namespace Outer.Inner{export const value=1;const hidden:number=2;import alias=Outer.Other;export import shown=Outer.Other;export{hidden};namespace Nested{}export function f():void{}}declare namespace Types{const a:string,b:number;let c;function f(...rest:string[]):void;class C{m():void}export default a}declare module"pkg"{import other from"other";export*from"other";export=other;global{var shared:string}}declare module"bare";declare global{interface Window{extra:string}}module Legacy{}/re/.test("a");
```

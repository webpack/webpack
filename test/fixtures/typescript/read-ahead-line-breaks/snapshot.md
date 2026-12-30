## blanks: code

```
const abstract = 1, async = 2, type = 3;
abstract
class Later {}
async
function after() {}
export { type };
export
const exported = 1;
function generic()      
        
       
  {
	return new Map();
}

```

## tokenizes: tokens

```
const[0,5] name[6,14] =[15,16] num[17,18] ,[18,19] name[20,25] =[26,27] num[28,29] ,[29,30] name[31,35] =[36,37] num[38,39] ;[39,40] name[41,49] class[50,55] name[56,61] {[62,63] }[63,64] name[65,70] function[71,79] name[80,85] ([85,86] )[86,87] {[88,89] }[89,90] export[91,97] {[98,99] name[100,104] }[105,106] ;[106,107] export[108,114] const[115,120] name[121,129] =[130,131] num[132,133] ;[133,134] function[135,143] name[144,151] ([151,152] )[152,153] {[179,180] return[182,188] new[189,192] name[193,196] ([196,197] )[197,198] ;[198,199] }[200,201] end=202
```

## parses: tree

```
Program[0,202] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="const"
    declarations[0]: VariableDeclarator[6,18]
      id: Identifier[6,14] name="abstract"
      init: Literal[17,18] value=1 raw="1"
    declarations[1]: VariableDeclarator[20,29]
      id: Identifier[20,25] name="async"
      init: Literal[28,29] value=2 raw="2"
    declarations[2]: VariableDeclarator[31,39]
      id: Identifier[31,35] name="type"
      init: Literal[38,39] value=3 raw="3"
  body[1]: ExpressionStatement[41,49]
    expression: Identifier[41,49] name="abstract"
  body[2]: ClassDeclaration[50,64]
    id: Identifier[56,61] name="Later"
    body: ClassBody[62,64]
  body[3]: ExpressionStatement[65,70]
    expression: Identifier[65,70] name="async"
  body[4]: FunctionDeclaration[71,90]
    id: Identifier[80,85] name="after"
    body: BlockStatement[88,90]
  body[5]: ExportNamedDeclaration[91,107]
    specifiers: ExportSpecifier[100,104]
      local: Identifier[100,104] name="type"
      exported: Identifier[100,104] name="type"
  body[6]: ExportNamedDeclaration[108,134]
    declaration: VariableDeclaration[115,134] kind="const"
      declarations: VariableDeclarator[121,133]
        id: Identifier[121,129] name="exported"
        init: Literal[132,133] value=1 raw="1"
  body[7]: FunctionDeclaration[135,201]
    id: Identifier[144,151] name="generic"
    body: BlockStatement[179,201]
      body: ReturnStatement[182,199]
        argument: NewExpression[189,198]
          callee: Identifier[193,196] name="Map"
```

## prints {"mode":"beautify"}: code

```
const abstract = 1, async = 2, type = 3;
abstract;
class Later {}
async;
function after() {}
export { type };
export const exported = 1;
function generic() {
  return new Map();
}
```

## prints {"mode":"minify"}: code

```
const abstract=1,async=2,type=3;abstract;class Later{}async;function after(){}export{type};export const exported=1;function generic(){return new Map}
```

## prints {"mode":"copy"}: code

```
const abstract = 1, async = 2, type = 3;
abstract
class Later {}
async
function after() {}
export { type };
export
const exported = 1;
function generic()      
        
       
  {
	return new Map();
}

```

## writes TypeScript's nodes: tree

```
Program[0,202] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="const"
    declarations[0]: VariableDeclarator[6,18]
      id: Identifier[6,14] name="abstract"
      init: Literal[17,18] value=1 raw="1"
    declarations[1]: VariableDeclarator[20,29]
      id: Identifier[20,25] name="async"
      init: Literal[28,29] value=2 raw="2"
    declarations[2]: VariableDeclarator[31,39]
      id: Identifier[31,35] name="type"
      init: Literal[38,39] value=3 raw="3"
  body[1]: ExpressionStatement[41,49]
    expression: Identifier[41,49] name="abstract"
  body[2]: ClassDeclaration[50,64]
    id: Identifier[56,61] name="Later"
    body: ClassBody[62,64]
  body[3]: ExpressionStatement[65,70]
    expression: Identifier[65,70] name="async"
  body[4]: FunctionDeclaration[71,90]
    id: Identifier[80,85] name="after"
    body: BlockStatement[88,90]
  body[5]: ExportNamedDeclaration[91,107] exportKind="value"
    specifiers: ExportSpecifier[100,104] exportKind="value"
      local: Identifier[100,104] name="type"
      exported: Identifier[100,104] name="type"
  body[6]: ExportNamedDeclaration[108,134] exportKind="value"
    declaration: VariableDeclaration[115,134] kind="const"
      declarations: VariableDeclarator[121,133]
        id: Identifier[121,129] name="exported"
        init: Literal[132,133] value=1 raw="1"
  body[7]: FunctionDeclaration[135,201]
    id: Identifier[144,151] name="generic"
    returnType: TSTypeAnnotation[153,178]
      typeAnnotation: TSTypeReference[155,178]
        typeName: Identifier[155,158] name="Map"
        typeArguments: TSTypeParameterInstantiation[158,178]
          params[0]: TSStringKeyword[161,167]
          params[1]: TSNumberKeyword[170,176]
    body: BlockStatement[179,201]
      body: ReturnStatement[182,199]
        argument: NewExpression[189,198]
          callee: Identifier[193,196] name="Map"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const abstract = 1, async = 2, type = 3;
abstract;
class Later {}
async;
function after() {}
export { type };
export const exported = 1;
function generic(): Map<string, number> {
  return new Map();
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
const abstract=1,async=2,type=3;abstract;class Later{}async;function after(){}export{type};export const exported=1;function generic():Map<string,number>{return new Map}
```

## blanks: code

```
const async = 1;
const call = async(1);
const typedCall = async        (1);
const arrow = async (value        ) => value;
async function asyncFunction   (value   )             {
	return value;
}

```

## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] num[14,15] ;[15,16] const[17,22] name[23,27] =[28,29] name[30,35] ([35,36] num[36,37] )[37,38] ;[38,39] const[40,45] name[46,55] =[56,57] name[58,63] ([71,72] num[72,73] )[73,74] ;[74,75] const[76,81] name[82,87] =[88,89] name[90,95] ([96,97] name[97,102] )[110,111] =>[112,114] name[115,120] ;[120,121] name[122,127] function[128,136] name[137,150] ([153,154] name[154,159] )[162,163] {[176,177] return[179,185] name[186,191] ;[191,192] }[193,194] end=195
```

## parses: tree

```
Program[0,195] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,11] name="async"
      init: Literal[14,15] value=1 raw="1"
  body[1]: VariableDeclaration[17,39] kind="const"
    declarations: VariableDeclarator[23,38]
      id: Identifier[23,27] name="call"
      init: CallExpression[30,38]
        callee: Identifier[30,35] name="async"
        arguments: Literal[36,37] value=1 raw="1"
  body[2]: VariableDeclaration[40,75] kind="const"
    declarations: VariableDeclarator[46,74]
      id: Identifier[46,55] name="typedCall"
      init: CallExpression[58,74]
        callee: Identifier[58,63] name="async"
        arguments: Literal[72,73] value=1 raw="1"
  body[3]: VariableDeclaration[76,121] kind="const"
    declarations: VariableDeclarator[82,120]
      id: Identifier[82,87] name="arrow"
      init: ArrowFunctionExpression[90,120] expression async
        params: Identifier[97,102] name="value"
        body: Identifier[115,120] name="value"
  body[4]: FunctionDeclaration[122,194] async
    id: Identifier[137,150] name="asyncFunction"
    params: Identifier[154,159] name="value"
    body: BlockStatement[176,194]
      body: ReturnStatement[179,192]
        argument: Identifier[186,191] name="value"
```

## prints {"mode":"beautify"}: code

```
const async = 1;
const call = async(1);
const typedCall = async(1);
const arrow = async (value) => value;
async function asyncFunction(value) {
  return value;
}
```

## prints {"mode":"minify"}: code

```
const async=1;const call=async(1);const typedCall=async(1);const arrow=async value=>value;async function asyncFunction(value){return value}
```

## prints {"mode":"copy"}: code

```
const async = 1;
const call = async(1);
const typedCall = async        (1);
const arrow = async (value        ) => value;
async function asyncFunction   (value   )             {
	return value;
}

```

## writes TypeScript's nodes: tree

```
Program[0,195] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,11] name="async"
      init: Literal[14,15] value=1 raw="1"
  body[1]: VariableDeclaration[17,39] kind="const"
    declarations: VariableDeclarator[23,38]
      id: Identifier[23,27] name="call"
      init: CallExpression[30,38]
        callee: Identifier[30,35] name="async"
        arguments: Literal[36,37] value=1 raw="1"
  body[2]: VariableDeclaration[40,75] kind="const"
    declarations: VariableDeclarator[46,74]
      id: Identifier[46,55] name="typedCall"
      init: CallExpression[58,74]
        callee: Identifier[58,63] name="async"
        typeArguments: TSTypeParameterInstantiation[63,71]
          params: TSNumberKeyword[64,70]
        arguments: Literal[72,73] value=1 raw="1"
  body[3]: VariableDeclaration[76,121] kind="const"
    declarations: VariableDeclarator[82,120]
      id: Identifier[82,87] name="arrow"
      init: ArrowFunctionExpression[90,120] expression async
        params: Identifier[97,110] name="value"
          typeAnnotation: TSTypeAnnotation[102,110]
            typeAnnotation: TSNumberKeyword[104,110]
        body: Identifier[115,120] name="value"
  body[4]: FunctionDeclaration[122,194] async
    id: Identifier[137,150] name="asyncFunction"
    typeParameters: TSTypeParameterDeclaration[150,153]
      params: TSTypeParameter[151,152]
        name: Identifier[151,152] name="T"
    params: Identifier[154,162] name="value"
      typeAnnotation: TSTypeAnnotation[159,162]
        typeAnnotation: TSTypeReference[161,162]
          typeName: Identifier[161,162] name="T"
    returnType: TSTypeAnnotation[163,175]
      typeAnnotation: TSTypeReference[165,175]
        typeName: Identifier[165,172] name="Promise"
        typeArguments: TSTypeParameterInstantiation[172,175]
          params: TSTypeReference[173,174]
            typeName: Identifier[173,174] name="T"
    body: BlockStatement[176,194]
      body: ReturnStatement[179,192]
        argument: Identifier[186,191] name="value"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const async = 1;
const call = async(1);
const typedCall = async<number>(1);
const arrow = async (value: number) => value;
async function asyncFunction<T>(value: T): Promise<T> {
  return value;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
const async=1;const call=async(1);const typedCall=async<number>(1);const arrow=async(value:number)=>value;async function asyncFunction<T>(value:T):Promise<T>{return value}
```

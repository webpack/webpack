## blanks: code

```
const id = async (
                   
  x   ) => x;
const first = async(
    
    
  x   , y   ) => x;
const flat = async     (x   ) => x;

```

## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] name[11,16] ([17,18] name[41,42] )[45,46] =>[47,49] name[50,51] ;[51,52] const[53,58] name[59,64] =[65,66] name[67,72] ([72,73] name[86,87] ,[90,91] name[92,93] )[96,97] =>[98,100] name[101,102] ;[102,103] const[104,109] name[110,114] =[115,116] name[117,122] ([127,128] name[128,129] )[132,133] =>[134,136] name[137,138] ;[138,139] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body[0]: VariableDeclaration[0,52] kind="const"
    declarations: VariableDeclarator[6,51]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[11,51] expression async
        params: Identifier[41,42] name="x"
        body: Identifier[50,51] name="x"
  body[1]: VariableDeclaration[53,103] kind="const"
    declarations: VariableDeclarator[59,102]
      id: Identifier[59,64] name="first"
      init: ArrowFunctionExpression[67,102] expression async
        params[0]: Identifier[86,87] name="x"
        params[1]: Identifier[92,93] name="y"
        body: Identifier[101,102] name="x"
  body[2]: VariableDeclaration[104,139] kind="const"
    declarations: VariableDeclarator[110,138]
      id: Identifier[110,114] name="flat"
      init: ArrowFunctionExpression[117,138] expression async
        params: Identifier[128,129] name="x"
        body: Identifier[137,138] name="x"
```

## prints {"mode":"beautify"}: code

```
const id = async (x) => x;
const first = async (x, y) => x;
const flat = async (x) => x;
```

## prints {"mode":"minify"}: code

```
const id=async x=>x;const first=async(x,y)=>x;const flat=async x=>x;
```

## prints {"mode":"copy"}: code

```
const id = async (
                   
  x   ) => x;
const first = async(
    
    
  x   , y   ) => x;
const flat = async     (x   ) => x;

```

## writes TypeScript's nodes: tree

```
Program[0,140] sourceType="module"
  body[0]: VariableDeclaration[0,52] kind="const"
    declarations: VariableDeclarator[6,51]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[11,51] expression async
        typeParameters: TSTypeParameterDeclaration[17,40]
          params: TSTypeParameter[21,38]
            name: Identifier[21,22] name="T"
            constraint: TSUnknownKeyword[31,38]
        params: Identifier[41,45] name="x"
          typeAnnotation: TSTypeAnnotation[42,45]
            typeAnnotation: TSTypeReference[44,45]
              typeName: Identifier[44,45] name="T"
        body: Identifier[50,51] name="x"
  body[1]: VariableDeclaration[53,103] kind="const"
    declarations: VariableDeclarator[59,102]
      id: Identifier[59,64] name="first"
      init: ArrowFunctionExpression[67,102] expression async
        typeParameters: TSTypeParameterDeclaration[72,85]
          params[0]: TSTypeParameter[76,77]
            name: Identifier[76,77] name="T"
          params[1]: TSTypeParameter[81,82]
            name: Identifier[81,82] name="U"
        params[0]: Identifier[86,90] name="x"
          typeAnnotation: TSTypeAnnotation[87,90]
            typeAnnotation: TSTypeReference[89,90]
              typeName: Identifier[89,90] name="T"
        params[1]: Identifier[92,96] name="y"
          typeAnnotation: TSTypeAnnotation[93,96]
            typeAnnotation: TSTypeReference[95,96]
              typeName: Identifier[95,96] name="U"
        body: Identifier[101,102] name="x"
  body[2]: VariableDeclaration[104,139] kind="const"
    declarations: VariableDeclarator[110,138]
      id: Identifier[110,114] name="flat"
      init: ArrowFunctionExpression[117,138] expression async
        typeParameters: TSTypeParameterDeclaration[123,127]
          params: TSTypeParameter[124,125]
            name: Identifier[124,125] name="T"
        params: Identifier[128,132] name="x"
          typeAnnotation: TSTypeAnnotation[129,132]
            typeAnnotation: TSTypeReference[131,132]
              typeName: Identifier[131,132] name="T"
        body: Identifier[137,138] name="x"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const id = async <T extends unknown>(x: T) => x;
const first = async <T, U>(x: T, y: U) => x;
const flat = async <T>(x: T) => x;
```

## prints {"typescript":true,"mode":"minify"}: code

```
const id=async<T extends unknown>(x:T)=>x;const first=async<T,U>(x:T,y:U)=>x;const flat=async<T>(x:T)=>x;
```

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

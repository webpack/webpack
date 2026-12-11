## tokenizes: tokens

```
export[0,6] const[7,12] name[13,17] =[18,19] ([20,21] )[21,22] =>[23,25] string[26,32|27,31]="made" ;[32,33] name[34,38] ;[38,39] name[40,47] .[47,48] name[48,51] ([51,52] name[52,56] ([56,57] )[57,58] )[58,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: ExportNamedDeclaration[0,33]
    declaration: VariableDeclaration[7,33] kind="const"
      declarations: VariableDeclarator[13,32]
        id: Identifier[13,17] name="make"
        init: ArrowFunctionExpression[20,32] expression
          body: Literal[26,32] value="made" raw="\"made\""
  body[1]: ExpressionStatement[34,39]
    expression: Identifier[34,38] name="make"
  body[2]: ExpressionStatement[40,60]
    expression: CallExpression[40,59]
      callee: MemberExpression[40,51]
        object: Identifier[40,47] name="console"
        property: Identifier[48,51] name="log"
      arguments: CallExpression[52,58]
        callee: Identifier[52,56] name="make"
```

## prints {"mode":"beautify"}: code

```
export const make = () => "made";
make;
console.log(make());
```

## prints {"mode":"minify"}: code

```
export const make=()=>"made";make;console.log(make());
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export const make=()=>"made";console.log(make());
```

## prints {"mode":"copy"}: code

```
export const make = () => "made";
make;
console.log(make());

```

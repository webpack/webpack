## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] ([8,9] )[9,10] =>[10,12] string[12,15|13,14]="b" +/-[15,16] name[16,17] ;[17,18] export[18,24] default[25,32] name[33,34] ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,7] name="B"
      init: ArrowFunctionExpression[8,17] expression
        body: BinaryExpression[12,17] operator="+"
          left: Literal[12,15] value="b" raw="\"b\""
          right: Identifier[16,17] name="v"
  body[1]: ExportDefaultDeclaration[18,35]
    declaration: Identifier[33,34] name="B"
```

## prints {"mode":"beautify"}: code

```
const B = () => "b" + v;
export default B;
```

## prints {"mode":"minify"}: code

```
const B=()=>"b"+v;export default B;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"module":true}: code

```
export default()=>"b"+v;
```

## prints {"mode":"copy"}: code

```
const B=()=>"b"+v;export default B;
```

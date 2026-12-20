## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] {[12,13] string[15,18|16,17]="a" :[18,19] true[20,24] ,[24,25] name[27,28] :[28,29] true[30,34] ,[34,35] string[37,41|38,40]="𐊧" :[41,42] true[43,47] ,[47,48] }[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: VariableDeclaration[0,50] kind="const"
    declarations: VariableDeclarator[6,50]
      id: Identifier[6,9] name="obj"
      init: ObjectExpression[12,50]
        properties[0]: Property[15,24] kind="init"
          key: Literal[15,18] value="a" raw="'a'"
          value: Literal[20,24] value=true raw="true"
        properties[1]: Property[27,34] kind="init"
          key: Identifier[27,28] name="b"
          value: Literal[30,34] value=true raw="true"
        properties[2]: Property[37,47] kind="init"
          key: Literal[37,41] value="𐊧" raw="\"𐊧\""
          value: Literal[43,47] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
const obj = {
  a: true,
  b: true,
  "𐊧": true,
};
```

## prints {"mode":"minify"}: code

```
const obj={a:true,b:true,"𐊧":true};
```

## prints {"mode":"copy"}: code

```
const obj = {
 'a': true,
 b: true,
 "𐊧": true,
}

```

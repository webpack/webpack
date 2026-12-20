## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[13,15] string[16,25|17,24]="Foo bar" ;[25,26] function[28,36] name[37,38] ([38,39] name[39,45] ,[45,46] name[47,50] )[50,51] {[52,53] return[56,62] name[63,69] [[69,70] string[70,75|71,74]="key" ][75,76] ;[76,77] }[78,79] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="const"
    declarations: VariableDeclarator[6,25]
      id: Identifier[6,7] name="a"
      init: ArrowFunctionExpression[10,25] expression
        body: Literal[16,25] value="Foo bar" raw="\"Foo bar\""
  body[1]: FunctionDeclaration[28,79]
    id: Identifier[37,38] name="b"
    params[0]: Identifier[39,45] name="object"
    params[1]: Identifier[47,50] name="key"
    body: BlockStatement[52,79]
      body: ReturnStatement[56,77]
        argument: MemberExpression[63,76] computed
          object: Identifier[63,69] name="object"
          property: Literal[70,75] value="key" raw="'key'"
```

## prints {"mode":"beautify"}: code

```
const a = () => "Foo bar";

function b(object, key) {
  return object["key"];
}
```

## prints {"mode":"minify"}: code

```
const a=()=>"Foo bar";function b(object,key){return object["key"]}
```

## prints {"mode":"copy"}: code

```
const a = () => "Foo bar";

function b(object, key) {
  return object['key'];
}

```

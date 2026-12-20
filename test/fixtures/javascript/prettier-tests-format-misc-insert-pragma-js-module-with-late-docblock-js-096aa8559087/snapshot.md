## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,16] )[16,17] {[18,19] return[23,29] name[30,33] +/-[34,35] num[36,37] +/-[38,39] num[40,41] ;[41,42] }[43,44] comment[46,98|48,96|46,48]/* const[100,105] name[106,111] =[112,113] string[114,124|115,123]="tomatoes" ;[124,125] end=126
```

## parses: tree

```
Program[0,126] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,12] name="foo"
    params: Identifier[13,16] name="bar"
    body: BlockStatement[18,44]
      body: ReturnStatement[23,42]
        argument: BinaryExpression[30,41] operator="+"
          left: BinaryExpression[30,37] operator="+"
            left: Identifier[30,33] name="bar"
            right: Literal[36,37] value=3 raw="3"
          right: Literal[40,41] value=4 raw="4"
  body[1]: VariableDeclaration[100,125] kind="const"
    declarations: VariableDeclarator[106,124]
      id: Identifier[106,111] name="fruit"
      init: Literal[114,124] value="tomatoes" raw="'tomatoes'"
```

## prints {"mode":"beautify"}: code

```
function foo(bar) {
  return bar + 3 + 4;
}
const fruit = "tomatoes";
```

## prints {"mode":"minify"}: code

```
function foo(bar){return bar+3+4}const fruit="tomatoes";
```

## prints {"mode":"copy"}: code

```
function foo(bar) { 
  return bar + 3 + 4;
}

/**
 * Some notes that should not be appended to
 */ 
const fruit = 'tomatoes';

```

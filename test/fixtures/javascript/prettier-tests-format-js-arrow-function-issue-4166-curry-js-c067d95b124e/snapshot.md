## tokenizes: tokens

```
const[0,5] name[6,17] =[18,19] name[20,24] =>[25,27] name[30,34] =>[35,37] name[42,46] =>[47,49] name[50,54] +/-[55,56] name[57,61] +/-[62,63] name[64,68] ;[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: VariableDeclaration[0,69] kind="const"
    declarations: VariableDeclarator[6,68]
      id: Identifier[6,17] name="myCurriedFn"
      init: ArrowFunctionExpression[20,68] expression
        params: Identifier[20,24] name="arg1"
        body: ArrowFunctionExpression[30,68] expression
          params: Identifier[30,34] name="arg2"
          body: ArrowFunctionExpression[42,68] expression
            params: Identifier[42,46] name="arg3"
            body: BinaryExpression[50,68] operator="+"
              left: BinaryExpression[50,61] operator="+"
                left: Identifier[50,54] name="arg1"
                right: Identifier[57,61] name="arg2"
              right: Identifier[64,68] name="arg3"
```

## prints {"mode":"beautify"}: code

```
const myCurriedFn = (arg1) => (arg2) => (arg3) => arg1 + arg2 + arg3;
```

## prints {"mode":"minify"}: code

```
const myCurriedFn=arg1=>arg2=>arg3=>arg1+arg2+arg3;
```

## prints {"mode":"copy"}: code

```
const myCurriedFn = arg1 =>
  arg2 =>
    arg3 => arg1 + arg2 + arg3;

```

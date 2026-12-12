## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] name[15,27] ([27,28] name[28,35] )[35,36] comment[37,63|39,61|37,39]/* name[64,70] .[70,71] name[71,73] ([73,74] string[74,83|75,82]="connect" ,[83,84] function[85,93] ([94,95] )[95,96] {[97,98] name[101,106] ([106,107] string[107,122|108,121]="Connected to " +/-[123,124] name[125,132] )[132,133] }[134,135] )[135,136] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="const"
    declarations: VariableDeclarator[6,36]
      id: Identifier[6,12] name="socket"
      init: CallExpression[15,36]
        callee: Identifier[15,27] name="socketClient"
        arguments: Identifier[28,35] name="address"
  body[1]: ExpressionStatement[64,136]
    expression: CallExpression[64,136]
      callee: MemberExpression[64,73]
        object: Identifier[64,70] name="socket"
        property: Identifier[71,73] name="on"
      arguments[0]: Literal[74,83] value="connect" raw="'connect'"
      arguments[1]: FunctionExpression[85,135]
        body: BlockStatement[97,135]
          body: ExpressionStatement[101,133]
            expression: CallExpression[101,133]
              callee: Identifier[101,106] name="debug"
              arguments: BinaryExpression[107,132] operator="+"
                left: Literal[107,122] value="Connected to " raw="'Connected to '"
                right: Identifier[125,132] name="address"
```

## prints {"mode":"beautify"}: code

```
const socket = socketClient(address);
socket.on(
  "connect",
  function() {
    debug("Connected to " + address);
  }
);
```

## prints {"mode":"minify"}: code

```
const socket=socketClient(address);socket.on("connect",function(){debug("Connected to "+address)});
```

## prints {"mode":"copy"}: code

```
const socket = socketClient(address)
/* istanbul ignore next */
socket.on('connect', function () {
  debug('Connected to ' + address)
})

```

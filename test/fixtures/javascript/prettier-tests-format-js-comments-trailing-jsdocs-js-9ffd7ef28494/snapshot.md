## tokenizes: tokens

```
const[0,5] name[6,23] =[24,25] name[26,33] .[33,34] name[34,51] =[52,53] {[54,55] name[58,64] :[64,65] name[66,72] .[72,73] name[73,79] ([79,80] {[80,81] name[82,86] :[86,87] string[88,96|89,95]="CLOSED" }[97,98] )[98,99] ,[99,100] name[103,112] :[112,113] name[114,120] .[120,121] name[121,127] ([127,128] {[128,129] name[130,134] :[134,135] string[136,147|137,146]="CONNECTED" }[148,149] )[149,150] ,[150,151] name[154,164] :[164,165] name[166,172] .[172,173] name[173,179] ([179,180] {[180,181] name[182,186] :[186,187] string[188,200|189,199]="CONNECTING" }[201,202] )[202,203] ,[203,204] name[207,220] :[220,221] name[222,228] .[228,229] name[229,235] ([235,236] {[236,237] name[238,242] :[242,243] string[244,259|245,258]="NOT_CONNECTED" }[260,261] )[261,262] }[263,264] ;[264,265] comment[267,282|269,280|267,269]/* comment[283,331|285,329|283,285]/* comment[332,753|334,751|332,334]/* comment[754,924|756,922|754,756]/* comment[925,1006|927,1004|925,927]/* end=1007
```

## parses: tree

```
Program[0,1007] sourceType="module"
  body: VariableDeclaration[0,265] kind="const"
    declarations: VariableDeclarator[6,264]
      id: Identifier[6,23] name="CONNECTION_STATUS"
      init: AssignmentExpression[26,264] operator="="
        left: MemberExpression[26,51]
          object: Identifier[26,33] name="exports"
          property: Identifier[34,51] name="CONNECTION_STATUS"
        right: ObjectExpression[54,264]
          properties[0]: Property[58,99] kind="init"
            key: Identifier[58,64] name="CLOSED"
            value: CallExpression[66,99]
              callee: MemberExpression[66,79]
                object: Identifier[66,72] name="Object"
                property: Identifier[73,79] name="freeze"
              arguments: ObjectExpression[80,98]
                properties: Property[82,96] kind="init"
                  key: Identifier[82,86] name="kind"
                  value: Literal[88,96] value="CLOSED" raw="'CLOSED'"
          properties[1]: Property[103,150] kind="init"
            key: Identifier[103,112] name="CONNECTED"
            value: CallExpression[114,150]
              callee: MemberExpression[114,127]
                object: Identifier[114,120] name="Object"
                property: Identifier[121,127] name="freeze"
              arguments: ObjectExpression[128,149]
                properties: Property[130,147] kind="init"
                  key: Identifier[130,134] name="kind"
                  value: Literal[136,147] value="CONNECTED" raw="'CONNECTED'"
          properties[2]: Property[154,203] kind="init"
            key: Identifier[154,164] name="CONNECTING"
            value: CallExpression[166,203]
              callee: MemberExpression[166,179]
                object: Identifier[166,172] name="Object"
                property: Identifier[173,179] name="freeze"
              arguments: ObjectExpression[180,202]
                properties: Property[182,200] kind="init"
                  key: Identifier[182,186] name="kind"
                  value: Literal[188,200] value="CONNECTING" raw="'CONNECTING'"
          properties[3]: Property[207,262] kind="init"
            key: Identifier[207,220] name="NOT_CONNECTED"
            value: CallExpression[222,262]
              callee: MemberExpression[222,235]
                object: Identifier[222,228] name="Object"
                property: Identifier[229,235] name="freeze"
              arguments: ObjectExpression[236,261]
                properties: Property[238,259] kind="init"
                  key: Identifier[238,242] name="kind"
                  value: Literal[244,259] value="NOT_CONNECTED" raw="'NOT_CONNECTED'"
```

## prints {"mode":"beautify"}: code

```
const CONNECTION_STATUS =
  exports.CONNECTION_STATUS =
    {
      CLOSED: Object.freeze({ kind: "CLOSED" }),
      CONNECTED: Object.freeze({ kind: "CONNECTED" }),
      CONNECTING: Object.freeze({ kind: "CONNECTING" }),
      NOT_CONNECTED: Object.freeze({ kind: "NOT_CONNECTED" })
    };
```

## prints {"mode":"minify"}: code

```
const CONNECTION_STATUS=exports.CONNECTION_STATUS={CLOSED:Object.freeze({kind:"CLOSED"}),CONNECTED:Object.freeze({kind:"CONNECTED"}),CONNECTING:Object.freeze({kind:"CONNECTING"}),NOT_CONNECTED:Object.freeze({kind:"NOT_CONNECTED"})};
```

## prints {"mode":"copy"}: code

```
const CONNECTION_STATUS = exports.CONNECTION_STATUS = {
  CLOSED: Object.freeze({ kind: 'CLOSED' }),
  CONNECTED: Object.freeze({ kind: 'CONNECTED' }),
  CONNECTING: Object.freeze({ kind: 'CONNECTING' }),
  NOT_CONNECTED: Object.freeze({ kind: 'NOT_CONNECTED' }) };

/* A comment */ /**
* A type that can be written to a buffer.
*/ /**
* Describes the connection status of a ReactiveSocket/DuplexConnection.
* - NOT_CONNECTED: no connection established or pending.
* - CONNECTING: when `connect()` has been called but a connection is not yet
*   established.
* - CONNECTED: when a connection is established.
* - CLOSED: when the connection has been explicitly closed via `close()`.
* - ERROR: when the connection has been closed for any other reason.
*/ /**
* A contract providing different interaction models per the [ReactiveSocket protocol]
* (https://github.com/ReactiveSocket/reactivesocket/blob/master/Protocol.md).
*/ /**
* A single unit of data exchanged between the peers of a `ReactiveSocket`.
*/

```

## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a{b:c}
```

## prints {"mode":"copy"}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"fixture":"insertManyTimes"}}: code

```
a{b:c x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x;y0:1;y1:1;y2:1;y3:1;y4:1;y5:1;y6:1;y7:1;y8:1;y9:1;y10:1;y11:1;y12:1;y13:1;y14:1;y15:1;y16:1;y17:1;y18:1;y19:1;y20:1;y21:1;y22:1;y23:1;y24:1;y25:1;y26:1;y27:1;y28:1;y29:1;y30:1;y31:1;y32:1;y33:1;y34:1;y35:1;y36:1;y37:1;y38:1;y39:1;y40:1;y41:1;y42:1;y43:1;y44:1;y45:1;y46:1;y47:1;y48:1;y49:1;y50:1;y51:1;y52:1;y53:1;y54:1;y55:1;y56:1;y57:1;y58:1;y59:1;y60:1;y61:1;y62:1;y63:1;y64:1;y65:1;y66:1;y67:1;y68:1;y69:1;y70:1;y71:1;y72:1;y73:1;y74:1;y75:1;y76:1;y77:1;y78:1;y79:1;y80:1;y81:1;y82:1;y83:1;y84:1;y85:1;y86:1;y87:1;y88:1;y89:1;y90:1;y91:1;y92:1;y93:1;y94:1;y95:1;y96:1;y97:1;y98:1;y99:1;y100:1;y101:1;y102:1;y103:1;y104:1;y105:1;y106:1;y107:1;y108:1;y109:1;y110:1;y111:1;y112:1;y113:1;y114:1;y115:1;y116:1;y117:1;y118:1;y119:1;y120:1;y121:1;y122:1;y123:1;y124:1;y125:1;y126:1;y127:1;y128:1;y129:1;y130:1;y131:1;y132:1;y133:1;y134:1;y135:1;y136:1;y137:1;y138:1;y139:1;y140:1;y141:1;y142:1;y143:1;y144:1;y145:1;y146:1;y147:1;y148:1;y149:1;y150:1;y151:1;y152:1;y153:1;y154:1;y155:1;y156:1;y157:1;y158:1;y159:1;y160:1;y161:1;y162:1;y163:1;y164:1;y165:1;y166:1;y167:1;y168:1;y169:1;y170:1;y171:1;y172:1;y173:1;y174:1;y175:1;y176:1;y177:1;y178:1;y179:1;y180:1;y181:1;y182:1;y183:1;y184:1;y185:1;y186:1;y187:1;y188:1;y189:1;y190:1;y191:1;y192:1;y193:1;y194:1;y195:1;y196:1;y197:1;y198:1;y199:1;y200:1;y201:1;y202:1;y203:1;y204:1;y205:1;y206:1;y207:1;y208:1;y209:1;y210:1;y211:1;y212:1;y213:1;y214:1;y215:1;y216:1;y217:1;y218:1;y219:1;y220:1;y221:1;y222:1;y223:1;y224:1;y225:1;y226:1;y227:1;y228:1;y229:1;y230:1;y231:1;y232:1;y233:1;y234:1;y235:1;y236:1;y237:1;y238:1;y239:1;y240:1;y241:1;y242:1;y243:1;y244:1;y245:1;y246:1;y247:1;y248:1;y249:1;y250:1;y251:1;y252:1;y253:1;y254:1;y255:1;y256:1;y257:1;y258:1;y259:1;y260:1;y261:1;y262:1;y263:1;y264:1;y265:1;y266:1;y267:1;y268:1;y269:1;y270:1;y271:1;y272:1;y273:1;y274:1;y275:1;y276:1;y277:1;y278:1;y279:1;y280:1;y281:1;y282:1;y283:1;y284:1;y285:1;y286:1;y287:1;y288:1;y289:1;y290:1;y291:1;y292:1;y293:1;y294:1;y295:1;y296:1;y297:1;y298:1;y299:1;y300:1;y301:1;y302:1;y303:1;y304:1;y305:1;y306:1;y307:1;y308:1;y309:1;y310:1;y311:1;y312:1;y313:1;y314:1;y315:1;y316:1;y317:1;y318:1;y319:1;y320:1;y321:1;y322:1;y323:1;y324:1;y325:1;y326:1;y327:1;y328:1;y329:1;y330:1;y331:1;y332:1;y333:1;y334:1;y335:1;y336:1;y337:1;y338:1;y339:1;y340:1;y341:1;y342:1;y343:1;y344:1;y345:1;y346:1;y347:1;y348:1;y349:1;y350:1;y351:1;y352:1;y353:1;y354:1;y355:1;y356:1;y357:1;y358:1;y359:1;y360:1;y361:1;y362:1;y363:1;y364:1;y365:1;y366:1;y367:1;y368:1;y369:1;y370:1;y371:1;y372:1;y373:1;y374:1;y375:1;y376:1;y377:1;y378:1;y379:1;y380:1;y381:1;y382:1;y383:1;y384:1;y385:1;y386:1;y387:1;y388:1;y389:1;y390:1;y391:1;y392:1;y393:1;y394:1;y395:1;y396:1;y397:1;y398:1;y399:1}
```

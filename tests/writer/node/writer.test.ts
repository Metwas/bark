import { Bark, Writer, info } from "../../../lib/environments/node";

const writer = new Writer();

const bark = new Bark({
       pipes: [
              {
                     destination: writer,
                     level: info(),
              },
       ],
});

bark.info("Hello");
